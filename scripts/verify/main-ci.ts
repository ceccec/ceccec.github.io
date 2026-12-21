/**
 * LAND IN MAIN, DEPLOY FROM THERE VIA CI — THE CODEMOD AND ITS GATE.
 *
 * The author's rule, 2026-12-21: "the rules are to land all in main and deploy from there via ci",
 * "make sure noone violates via codemod!!!", and "refuse only if technically proven impossible".
 *
 * So a deploy is never simply refused. Asked for anywhere, the guard takes the compliant path itself:
 *   · in CI on the default branch (or a tag on it) it deploys;
 *   · on a laptop, it lands the committed work on the default branch through the repository's own push
 *     hooks (fast-forward only), then hands the deploy to the CI workflow that runs it there;
 *   · it refuses only where that path is proven impossible, and prints the proof: uncommitted changes, a
 *     branch that diverged from the default branch, a push the hooks or the remote refused, a CI run the
 *     host would not start (its own error), or no workflow that runs the deploy at all.
 *
 * One file, any repository:
 *   scan     every deploy — package.json scripts, the script files they run, workflow steps, git hooks
 *   codemod  rewrites every one of them to the rule:
 *            · writes .github/main-ci-only.mjs (the guard) and .github/main-ci-only.json (each deploy's own
 *              command and the CI workflow that runs it)
 *            · each deploy script becomes `node .github/main-ci-only.mjs <name>`; its command moves to the map
 *            · each script file that deploys imports the guard first
 *            · each deploy step in a workflow gets an `if:` on the default branch (and tags, where the workflow
 *              is tag-triggered), so a pull request or another branch skips it instead of failing
 *            · a deploy in a versioned git hook is removed, and the workflow that runs it is made to run on
 *              every push to the default branch, so landing is what deploys
 *            · what it cannot rewrite it lists, with why
 *   gate     `npm run verify:main-ci` — this repository holds the rule, or the commit is refused
 */

import { execSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'

/** A command that changes what is served: a deploy, a publish, or a write to the remote production store. */
const DEPLOYS = [
  /\bwrangler\s+(?:deploy|publish|versions\s+deploy|pages\s+deploy|secret\s+put|secret\s+bulk)\b/,
  /\bwrangler\s+d1\s+migrations\s+apply\b[^\n&|;]*--remote\b/,
  // a remote D1 statement is a deploy when it writes: a file of statements, or a write verb (a SELECT only reads)
  /\bwrangler\s+d1\s+execute\b(?=[^\n&|;]*--remote\b)(?=[^\n&|;]*(?:--file\b|\b(?:INSERT|UPDATE|DELETE|REPLACE|CREATE|DROP|ALTER|PRAGMA\s+optimize)\b))/i,
  /\bopennextjs-cloudflare\s+deploy\b/,
  /\b(?:npm|pnpm|yarn)\s+publish\b/,
  /\bvercel\b[^\n&|;]*--prod\b/,
  /\bgh-pages\s+-d\b/,
  /\bNODE_ENV=production\b[^\n&|;]*\bpayload\s+migrate\b/,
]
const DEPLOY_ACTIONS = /uses:\s*['"]?(?:actions\/deploy-pages|cloudflare\/wrangler-action|cloudflare\/pages-action|peaceiris\/actions-gh-pages|JamesIves\/github-pages-deploy-action)@/
const DRY = /--dry-run\b|--dryRun\b|--local\b|_REMOTE=false\b/
/** A line of a script file that runs a command, not one that only prints or explains it. */
const EXECUTES = /\b(?:exec|execSync|execFile|execFileSync|spawn|spawnSync|execa|run|sh)\s*\(|\$`/
const unquote = (l: string) => l.replace(/['"`,[\]]/g, ' ')
const GUARD = '.github/main-ci-only.mjs'
const MAP = '.github/main-ci-only.json'
const GUARD_CALL = `node ${GUARD}`

const isDeploy = (text: string) => !DRY.test(text) && DEPLOYS.some((re) => re.test(text))
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const invokes = (text: string, name: string) => new RegExp(`\\b(?:npm|pnpm|yarn)\\s+(?:run\\s+)?${esc(name)}(?![\\w:-])`).test(text)

export type Finding = { file: string; line: number; kind: 'script' | 'source' | 'step' | 'hook' | 'guard' | 'map'; detail: string; fixable: boolean }
type Entry = { command?: string; workflow: string | null; onPush: boolean }

/**
 * A guarded script keeps its command in sight, single-quoted after its name, so every reader of package.json — a
 * reachability gate, a person — still sees what it runs: `node .github/main-ci-only.mjs deploy 'node scripts/deploy.ts'`.
 * The quotes keep `&&` and `"` inside the one argument the guard runs; the older form without it reads the map.
 */
const shq = (cmd: string) => `'${cmd.replace(/'/g, `'\\''`)}'`
export const guarded = (name: string, command: string) => `${GUARD_CALL} ${name} ${shq(command)}`
function guardedCommand(name: string, script: string): string | null {
  const head = `${GUARD_CALL} ${name} '`
  if (!script.startsWith(head) || !script.endsWith("'")) return null
  return script.slice(head.length, -1).replace(/'\\''/g, "'")
}
const isGuarded = (name: string, script: string) => script === `${GUARD_CALL} ${name}` || guardedCommand(name, script) !== null
type Sidecar = { branch: string; scripts: Record<string, Entry>; sources: Record<string, Omit<Entry, 'command'>> }

export function defaultBranch(root: string): string {
  try {
    return execSync('git symbolic-ref --short refs/remotes/origin/HEAD', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim().replace(/^origin\//, '') || 'main'
  } catch {
    return 'main'
  }
}

/** The guard. Static: the branch and every deploy's command live in the map beside it. */
export const GUARD_SOURCE = `// Generated by the main-CI codemod (ceccec scripts/verify/main-ci.ts). Do not edit by hand: rerun the codemod.
// The author's rule, 2026-12-21: land all in main and deploy from there via CI; refuse only if technically
// proven impossible. In CI on the default branch it deploys. Anywhere else it lands the committed work on the
// default branch through the repository's own push hooks and hands the deploy to CI, or prints why it cannot.
import { execSync, spawnSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = dirname(HERE)
const MAP = JSON.parse(readFileSync(join(HERE, 'main-ci-only.json'), 'utf8'))
const B = MAP.branch
const env = process.env
const self = resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)
const name = self ? process.argv[2] : undefined
const source = self ? undefined : relative(ROOT, resolve(process.argv[1] ?? ''))
const entry = name ? MAP.scripts[name] : source ? MAP.sources[source] : undefined
const what = name ?? source ?? 'this deploy'
const sh = (c) => execSync(c, { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim()
const refuse = (why, proof) => { console.error(\`refused, proven impossible: \${why}\\n  proof: \${proof}\`); process.exit(1) }
function landedHere() {
  // Cloudflare Workers Builds is CI too: it builds a branch of the connected repository, and on the default branch it is the
  // deploy this rule asks for (WORKERS_CI and WORKERS_CI_BRANCH are set by that build environment)
  if (env.WORKERS_CI === '1') {
    if (env.WORKERS_CI_BRANCH === B) return true
    refuse(\`Workers Builds is building \${env.WORKERS_CI_BRANCH || '(no branch)'}, not \${B}\`, \`WORKERS_CI_BRANCH=\${env.WORKERS_CI_BRANCH ?? ''}\`)
  }
  if (env.GITHUB_ACTIONS !== 'true') return false
  if (/^pull_request/.test(env.GITHUB_EVENT_NAME ?? '')) refuse('a pull request is not the default branch, and a run on it cannot land', \`event \${env.GITHUB_EVENT_NAME}\`)
  const ref = env.GITHUB_REF ?? ''
  if (ref === \`refs/heads/\${B}\`) return true
  if (sh('git rev-parse --is-shallow-repository') === 'true') sh('git fetch -q --unshallow --no-tags origin')
  sh(\`git fetch -q --no-tags origin \${B}\`)
  const head = sh('git rev-parse HEAD'), tip = sh('git rev-parse FETCH_HEAD')
  if (head === tip) return true
  try { sh('git merge-base --is-ancestor HEAD FETCH_HEAD') } catch { refuse(\`\${ref} holds work that is not on \${B}; land it first\`, \`HEAD \${head} is not on origin/\${B} \${tip}\`) }
  if (ref.startsWith('refs/tags/')) return true
  refuse(\`\${ref} is behind \${B}; a deploy from it would roll \${B} back\`, \`HEAD \${head} ≠ origin/\${B} \${tip}\`)
}
function handToCi() {
  if (!entry) { if (self) refuse(\`no map entry for \${what}\`, \`\${MAP_PATH()} has none; rerun the codemod\`); return }
  if (!entry.workflow) refuse(\`no CI workflow runs \${what}\`, \`no workflow in .github/workflows runs it on \${B}; add one, then rerun the codemod\`)
  sh(\`git fetch -q --no-tags origin \${B}\`)
  const dirty = sh('git status --porcelain --untracked-files=no')
  if (dirty) refuse('uncommitted changes are on no branch, so CI cannot deploy them', dirty.split('\\n').slice(0, 5).join('; '))
  const head = sh('git rev-parse HEAD'), tip = sh('git rev-parse FETCH_HEAD')
  let pushed = false
  if (head !== tip) {
    try { sh(\`git merge-base --is-ancestor \${tip} HEAD\`) } catch { refuse(\`this branch diverged from \${B}; rebase it onto origin/\${B}\`, \`origin/\${B} \${tip} is not an ancestor of HEAD \${head}\`) }
    console.log(\`landing \${head.slice(0, 8)} on \${B} through the repository's own push hooks\`)
    const p = spawnSync('git', ['push', 'origin', \`HEAD:\${B}\`], { cwd: ROOT, stdio: 'inherit' })
    if (p.status !== 0) refuse(\`the push to \${B} was refused\`, \`git push exited \${p.status}; its hooks or the remote printed why above\`)
    pushed = true
  }
  const mark = sh('git rev-parse --git-path main-ci-handed')
  const key = \`\${entry.workflow}@\${head}\`
  if (existsSync(join(ROOT, mark)) && readFileSync(join(ROOT, mark), 'utf8') === key) { console.log(\`already handed to CI: \${key}\`); process.exit(0) }
  if (!(pushed && entry.onPush)) {
    const d = spawnSync('gh', ['workflow', 'run', entry.workflow, '--ref', B], { cwd: ROOT, encoding: 'utf8' })
    if (d.status !== 0) refuse(\`CI would not start \${entry.workflow} on \${B}\`, (d.stderr || d.stdout || \`gh exited \${d.status}\`).trim().split('\\n')[0])
  }
  writeFileSync(join(ROOT, mark), key)
  console.log(\`handed to CI: \${entry.workflow} deploys \${head.slice(0, 8)} from \${B}. Nothing was deployed from this machine.\`)
  process.exit(0)
}
function MAP_PATH() { return '.github/main-ci-only.json' }
if (!landedHere()) handToCi()
const command = self ? (process.argv[3] ?? entry?.command) : undefined
if (self && command) { const r = spawnSync(command, { cwd: ROOT, stdio: 'inherit', shell: true }); process.exit(r.status ?? 1) }
`

function files(dir: string, keep: (p: string) => boolean, out: string[] = []): string[] {
  if (!existsSync(dir)) return out
  for (const e of readdirSync(dir)) {
    if (e === 'node_modules' || e === '.git' || e === 'dist' || e === '.next' || e === '.open-next' || e === '.wrangler') continue
    const p = join(dir, e)
    const s = statSync(p)
    if (s.isDirectory()) files(p, keep, out)
    else if (keep(p)) out.push(p)
  }
  return out
}

function readMap(root: string): Sidecar | null {
  const p = join(root, MAP)
  return existsSync(p) ? (JSON.parse(readFileSync(p, 'utf8')) as Sidecar) : null
}

function committedMap(root: string): Sidecar | null {
  try {
    return JSON.parse(execSync(`git show HEAD:${MAP}`, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString()) as Sidecar
  } catch {
    return null
  }
}

/** Script files (scripts/, bin/, deploy/) whose own text runs a deploy. */
function deploySources(root: string): Map<string, number> {
  const found = new Map<string, number>()
  for (const dir of ['scripts', 'bin', 'deploy']) {
    for (const p of files(join(root, dir), (f) => /\.(?:m?[jt]s|sh)$/.test(f))) {
      const sh = p.endsWith('.sh')
      const lines = readFileSync(p, 'utf8').split('\n')
      const code = (l: string) => {
        const t = l.trim()
        return Boolean(t) && !t.startsWith('#') && !t.startsWith('//') && !t.startsWith('*') && !/\bconsole\.(?:log|error|warn|info)\(/.test(t)
      }
      // A file deploys when it runs commands anywhere and names a deploy anywhere: the command often sits in an
      // array literal on one line (['wrangler', 'deploy']) and the spawn that runs it on another.
      const runs = sh || lines.some((l) => code(l) && EXECUTES.test(l))
      const argv = (l: string) => /\[\s*['"`]/.test(l) && /['"`]\s*,\s*['"`]/.test(l)
      const at = !runs ? -1 : lines.findIndex((l) => code(l) && (sh ? isDeploy(l.trim()) : isDeploy(unquote(l)) && (EXECUTES.test(l) || argv(l))))
      if (at >= 0) found.set(relative(root, p), at + 1)
    }
  }
  return found
}

/** The package scripts as they stand, with each guarded one read through the map: name → its real command. */
function realScripts(root: string): Record<string, string> {
  const pkg = join(root, 'package.json')
  if (!existsSync(pkg)) return {}
  const scripts = (JSON.parse(readFileSync(pkg, 'utf8')).scripts ?? {}) as Record<string, string>
  // the map as it stands, else as the last commit holds it: a deleted map loses no command the codemod can recover
  const map = readMap(root) ?? committedMap(root)
  return Object.fromEntries(Object.entries(scripts).map(([n, c]) => [n, guardedCommand(n, c) ?? (c === `${GUARD_CALL} ${n}` && map?.scripts[n]?.command ? map.scripts[n]!.command! : c)]))
}

function scriptDeploys(command: string, sources: Map<string, number>): boolean {
  if (isDeploy(command)) return true
  if (DRY.test(command)) return false
  return [...sources.keys()].some((src) => command.includes(src))
}

type Step = { start: number; end: number; indent: number; text: string }
type Workflow = { file: string; yaml: string; lines: string[]; steps: Step[]; dispatch: boolean; onPush: boolean; tags: boolean }

function stepsOf(lines: string[]): Step[] {
  const out: Step[] = []
  for (let i = 0; i < lines.length; i++) {
    if (!/^\s*steps:\s*$/.test(lines[i]!)) continue
    const base = lines[i]!.search(/\S/)
    let j = i + 1
    while (j < lines.length) {
      const l = lines[j]!
      if (l.trim() && l.search(/\S/) <= base) break
      const m = /^(\s*)- /.exec(l)
      if (m) {
        const indent = m[1]!.length
        let k = j + 1
        while (k < lines.length && !(lines[k]!.trim() && lines[k]!.search(/\S/) <= indent)) k++
        out.push({ start: j, end: k, indent, text: lines.slice(j, k).join('\n') })
        j = k
      } else j++
    }
  }
  return out
}

function onBlock(yaml: string): string {
  return /^(?:on|'on'|"on"):\s*\n([\s\S]*?)(?=^\S)/m.exec(yaml)?.[1] ?? /^(?:on|'on'|"on"):\s*(.+)$/m.exec(yaml)?.[1] ?? ''
}

function workflows(root: string, branch: string): Workflow[] {
  return files(join(root, '.github', 'workflows'), (f) => /\.ya?ml$/.test(f)).map((p) => {
    const yaml = readFileSync(p, 'utf8')
    const on = onBlock(yaml)
    const push = /\bpush\s*:([\s\S]*?)(?=^\s{0,2}\w|\Z)/m.exec(on)?.[1] ?? (/\bpush\b/.test(on) ? '' : null)
    const onPush = push !== null && (!/branches\s*:/.test(push) || new RegExp(`\\b${esc(branch)}\\b`).test(push))
    const lines = yaml.split('\n')
    return { file: relative(root, p), yaml, lines, steps: stepsOf(lines), dispatch: /\bworkflow_dispatch\b/.test(on), onPush, tags: /\btags\s*:/.test(on) || /\brelease\s*:/.test(on) }
  })
}

const isDeployStep = (full: string, sources: Map<string, number>) => {
  const text = full.split('\n').filter((l) => !/^\s*(?:-\s+)?name:/.test(l) && !/^\s*#/.test(l)).join('\n')
  // a dry run inside an expression (${{ inputs.dry && '--dry-run' || '' }}) is a choice, not a guarantee
  return !DRY.test(text.replace(/\$\{\{[^}]*\}\}/g, '')) && (DEPLOY_ACTIONS.test(text) || isDeploy(text) || [...sources.keys()].some((s) => text.includes(s))
    || /\b(?:npm|pnpm|yarn)\s+(?:run\s+)?(?:deploy|ship|publish)(?::[\w-]+)?\b/.test(text))
}

/** The CI workflow that runs a deploy script, directly or through the scripts that call it. */
function workflowFor(name: string, scripts: Record<string, string>, flows: Workflow[], sources: Map<string, number> = new Map()): { workflow: string | null; onPush: boolean } {
  const callers = new Set([name])
  for (let grew = true; grew;) {
    grew = false
    for (const [n, c] of Object.entries(scripts)) if (!callers.has(n) && [...callers].some((x) => invokes(c, x))) { callers.add(n); grew = true }
  }
  // a step runs the script by its name, or runs the script file the script runs (npx tsx scripts/ship.ts)
  const files = [...sources.keys()].filter((src) => scripts[name]?.includes(src))
  const hit = flows.filter((w) => (w.dispatch || w.onPush) && w.steps.some((s) => [...callers].some((x) => invokes(s.text, x)) || files.some((f) => s.text.includes(f))))
  const best = hit.find((w) => w.onPush) ?? hit[0]
  return { workflow: best ? best.file.replace(/^\.github\/workflows\//, '') : null, onPush: Boolean(best?.onPush) }
}

function stepCondition(branch: string, tags: boolean): string {
  const main = `github.ref == 'refs/heads/${branch}' && !startsWith(github.event_name, 'pull_request')`
  return tags ? `(${main}) || startsWith(github.ref, 'refs/tags/')` : main
}

function stepHoldsRule(step: Step, branch: string): boolean {
  const cond = /^\s*(?:-\s+)?if:\s*(.+)$/m.exec(step.text)?.[1] ?? ''
  return cond.includes(`refs/heads/${branch}`) && (!isDeploy(step.text) || step.text.includes(GUARD_CALL))
}

function hookFiles(root: string): string[] {
  let configured = ''
  try { configured = execSync('git config core.hooksPath', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() } catch { /* default */ }
  const dirs = new Set(['.githooks', '.husky', configured].filter((d) => d && !d.startsWith('.git/') && !d.startsWith('/')))
  return [...dirs].flatMap((d) => files(join(root, d), (f) => !f.endsWith('.sample')))
}

const hookDeploys = (line: string, scripts: Record<string, string>, deployNames: string[]) =>
  !/^\s*(?:#|\/\/)/.test(line) && (isDeploy(line) || deployNames.some((n) => invokes(line, n)) || /\b(?:npm|pnpm|yarn)\s+(?:run\s+)?(?:deploy|ship)(?::[\w-]+)?\b/.test(line))

export function scan(root = process.cwd()): Finding[] {
  const branch = defaultBranch(root)
  const out: Finding[] = []
  const sources = deploySources(root)
  const scripts = realScripts(root)
  const pkgText = existsSync(join(root, 'package.json')) ? readFileSync(join(root, 'package.json'), 'utf8') : ''
  const raw = pkgText ? ((JSON.parse(pkgText).scripts ?? {}) as Record<string, string>) : {}
  const flows = workflows(root, branch)
  const map = readMap(root)
  const deployNames = Object.keys(scripts).filter((n) => scriptDeploys(scripts[n]!, sources))
  // A script already routed through the guard whose command is gone from the map: the guard would refuse it
  // everywhere, and its real command can only come back from history, so the repository's session restores it.
  const orphans = Object.keys(raw).filter((n) => raw[n] === `${GUARD_CALL} ${n}` && scripts[n] === raw[n])
  for (const n of orphans) {
    const line = pkgText.split('\n').findIndex((l) => l.includes(JSON.stringify(n) + ':')) + 1
    out.push({ file: MAP, line, kind: 'map', detail: `"${n}" runs through the guard but the map has no command for it: restore its entry from git history (git log -p -- ${MAP})`, fixable: false })
  }

  for (const n of deployNames) {
    const line = pkgText.split('\n').findIndex((l) => l.includes(JSON.stringify(n) + ':')) + 1
    if (!isGuarded(n, raw[n]!)) out.push({ file: 'package.json', line, kind: 'script', detail: `"${n}" deploys from wherever it is run: ${scripts[n]!.slice(0, 110)}`, fixable: true })
    else if (raw[n] !== guarded(n, scripts[n]!)) out.push({ file: 'package.json', line, kind: 'script', detail: `"${n}" runs through the guard but hides its command in the map: write it in place, where every reader of package.json sees it`, fixable: true })
    else {
      const want = workflowFor(n, scripts, flows, sources)
      const have = map?.scripts[n]
      if (!have || have.workflow !== want.workflow || have.onPush !== want.onPush) out.push({ file: MAP, line: 1, kind: 'map', detail: `"${n}" is mapped to ${have?.workflow ?? 'nothing'}; the workflow that runs it is ${want.workflow ?? 'none'}`, fixable: true })
      if (!want.workflow) out.push({ file: 'package.json', line, kind: 'script', detail: `"${n}" has no CI workflow that runs it on ${branch}: add one (workflow_dispatch or push to ${branch}) that runs it`, fixable: false })
    }
  }

  // Remote D1 statements whose SQL is a variable: the text cannot say whether they write, so the repository's own session decides.
  for (const dir of ['scripts', 'bin', 'deploy']) {
    for (const p of files(join(root, dir), (f) => /\.(?:m?[jt]s|sh)$/.test(f))) {
      const rel = relative(root, p)
      if (sources.has(rel)) continue
      const lines = readFileSync(p, 'utf8').split('\n')
      const at = lines.findIndex((l) => !/main-ci: reads only/.test(l) && /\bd1\b/.test(l) && /--remote\b/.test(l) && /--command['"`]?\s*,?\s*(?:\$\{|[A-Za-z_$][\w.$]*\s*[,\])])/.test(l) && !/\bSELECT\b/i.test(l))
      if (at >= 0 && !readFileSync(p, 'utf8').includes('main-ci-only.mjs')) out.push({ file: rel, line: at + 1, kind: 'source', detail: 'runs variable SQL on the remote D1: if it can write, import the guard first; if it only reads, end that line with the comment `main-ci: reads only`', fixable: false })
    }
  }

  for (const [src, line] of sources) {
    const text = readFileSync(join(root, src), 'utf8')
    const esm = /\.(?:m?ts|mjs)$/.test(src) || /^\s*(?:import|export)\s/m.test(text)
    if (!text.includes('main-ci-only.mjs')) out.push({ file: src, line, kind: 'source', detail: esm || src.endsWith('.sh') ? 'runs a deploy without the guard' : 'runs a deploy without the guard, and as CommonJS it cannot import the ESM guard: convert it to ESM', fixable: esm || src.endsWith('.sh') })
  }

  for (const w of flows) {
    for (const step of w.steps) {
      if (!isDeployStep(step.text, sources) || stepHoldsRule(step, branch)) continue
      out.push({ file: w.file, line: step.start + 1, kind: 'step', detail: `a deploy step that runs off ${branch}: ${step.text.split('\n')[0]!.trim().slice(0, 100)}`, fixable: true })
    }
  }

  for (const hook of hookFiles(root)) {
    readFileSync(hook, 'utf8').split('\n').forEach((l, i) => {
      if (hookDeploys(l, scripts, deployNames)) out.push({ file: relative(root, hook), line: i + 1, kind: 'hook', detail: `a git hook deploys from a laptop: ${l.trim().slice(0, 100)}`, fixable: true })
    })
  }

  if (deployNames.length || orphans.length || sources.size || out.some((f) => f.kind === 'step')) {
    const guard = join(root, GUARD)
    if (!existsSync(guard) || readFileSync(guard, 'utf8') !== GUARD_SOURCE) out.push({ file: GUARD, line: 1, kind: 'guard', detail: 'missing or stale', fixable: true })
    if (!map || map.branch !== branch) out.push({ file: MAP, line: 1, kind: 'map', detail: `missing or not on ${branch}`, fixable: true })
  }
  return out
}

function addPushTrigger(w: Workflow, branch: string): string {
  if (w.onPush) return w.yaml
  const m = /^(on|'on'|"on"):\s*\n/m.exec(w.yaml)
  if (!m) return w.yaml
  const at = m.index + m[0].length
  const push = /^(\s+)push\s*:\s*\n/m.exec(w.yaml.slice(at))
  if (push) {
    const pi = at + push.index + push[0].length
    const indent = push[1]!.length + 2
    return `${w.yaml.slice(0, pi)}${' '.repeat(indent)}branches: [${branch}] # main-ci codemod: landing on ${branch} deploys\n${w.yaml.slice(pi)}`
  }
  return `${w.yaml.slice(0, at)}  push: # main-ci codemod: landing on ${branch} deploys, so no hook deploys from a laptop\n    branches: [${branch}]\n${w.yaml.slice(at)}`
}

/** Rewrites every fixable finding in place; returns what it changed and what is left, each with why. */
export function codemod(root = process.cwd()): { changed: string[]; left: Finding[] } {
  const branch = defaultBranch(root)
  const before = scan(root)
  const changed = new Set<string>()
  if (!before.length) return { changed: [], left: [] }
  const sources = deploySources(root)

  // 1. Hooks first: a deploy in a hook goes, and the workflow that runs it must deploy on every landing.
  let flows = workflows(root, branch)
  const scripts0 = realScripts(root)
  const deployNames0 = Object.keys(scripts0).filter((n) => scriptDeploys(scripts0[n]!, sources))
  for (const hookRel of new Set(before.filter((f) => f.kind === 'hook').map((f) => f.file))) {
    const path = join(root, hookRel)
    const lines = readFileSync(path, 'utf8').split('\n')
    let cut = false
    const kept = lines.map((l) => {
      if (!hookDeploys(l, scripts0, deployNames0)) return l
      const name = deployNames0.find((n) => invokes(l, n)) ?? deployNames0.find((n) => /^(?:deploy|ship)$/.test(n)) ?? deployNames0[0]
      const flow = name ? workflowFor(name, scripts0, flows, sources) : { workflow: null, onPush: false }
      if (!flow.workflow) return l
      const w = flows.find((x) => x.file.endsWith(flow.workflow!))!
      const next = addPushTrigger(w, branch)
      if (next !== w.yaml) { writeFileSync(join(root, w.file), next); changed.add(w.file); flows = workflows(root, branch) }
      cut = true
      return `${l.match(/^\s*/)![0]}: # main-ci codemod: this deploy moved to CI — ${flow.workflow} runs it on every push to ${branch}`
    })
    if (cut) { writeFileSync(path, kept.join('\n')); changed.add(hookRel) }
  }

  // 2. Scripts: each deploy script runs through the guard; its command and its workflow go to the map.
  const scripts = realScripts(root)
  const deployNames = Object.keys(scripts).filter((n) => scriptDeploys(scripts[n]!, sources))
  const map: Sidecar = { branch, scripts: {}, sources: {} }
  for (const n of deployNames) map.scripts[n] = workflowFor(n, scripts, flows, sources)
  for (const src of sources.keys()) {
    const caller = deployNames.find((n) => scripts[n]!.includes(src))
    map.sources[src] = caller ? { workflow: map.scripts[caller]!.workflow, onPush: map.scripts[caller]!.onPush } : { workflow: null, onPush: false }
  }
  if (deployNames.length) {
    const pkgPath = join(root, 'package.json')
    let text = readFileSync(pkgPath, 'utf8')
    for (const n of deployNames) {
      const pkgNow = (JSON.parse(text).scripts ?? {}) as Record<string, string>
      const cur = pkgNow[n]!
      if (cur === guarded(n, scripts[n]!)) continue
      const re = new RegExp(`(${esc(JSON.stringify(n))}\\s*:\\s*)${esc(JSON.stringify(cur))}`)
      text = text.replace(re, () => `${re.exec(text)![1]}${JSON.stringify(guarded(n, scripts[n]!))}`)
    }
    writeFileSync(pkgPath, text)
    changed.add('package.json')
  }

  // 3. Script files that deploy import the guard first.
  for (const f of before.filter((x) => x.kind === 'source' && x.fixable)) {
    const path = join(root, f.file)
    const text = readFileSync(path, 'utf8')
    const rel = relative(dirname(path), join(root, GUARD)).replace(/\\/g, '/')
    const spec = rel.startsWith('.') ? rel : `./${rel}`
    if (f.file.endsWith('.sh')) {
      const lines = text.split('\n')
      const at = lines[0]?.startsWith('#!') ? 1 : 0
      lines.splice(at, 0, `node "$(git rev-parse --show-toplevel)/${GUARD}" || exit $? # main-ci codemod: lands on ${branch} and hands this deploy to CI`)
      writeFileSync(path, lines.join('\n'))
    } else {
      const lines = text.split('\n')
      const at = lines[0]?.startsWith('#!') ? 1 : 0
      lines.splice(at, 0, `import '${spec}' // main-ci codemod: off CI this lands on ${branch} and hands the deploy to CI first`)
      writeFileSync(path, lines.join('\n'))
    }
    changed.add(f.file)
  }

  // 4. Workflow steps that deploy run only on the default branch (and tags, where tag-triggered).
  for (const wfRel of new Set(scan(root).filter((f) => f.kind === 'step').map((f) => f.file))) {
    const w = workflows(root, branch).find((x) => x.file === wfRel)!
    const lines = w.lines
    const cond = stepCondition(branch, w.tags)
    for (const step of [...w.steps].reverse()) {
      if (!isDeployStep(step.text, sources) || stepHoldsRule(step, branch)) continue
      const body = lines.slice(step.start, step.end)
      const ifAt = body.findIndex((l, i) => (i === 0 ? /^\s*-\s+if:/ : /^\s*if:/).test(l))
      if (ifAt >= 0) {
        const old = /if:\s*(.+)$/.exec(body[ifAt]!)![1]!.trim().replace(/^\$\{\{\s*|\s*\}\}$/g, '')
        if (!old.includes(`refs/heads/${branch}`)) body[ifAt] = body[ifAt]!.replace(/if:\s*.+$/, `if: \${{ (${old}) && (${cond}) }}`)
      } else body.splice(1, 0, `${' '.repeat(step.indent + 2)}if: \${{ ${cond} }}`)
      if (isDeploy(body.join('\n')) && !body.join('\n').includes(GUARD_CALL)) {
        const runAt = body.findIndex((l, i) => (i === 0 ? /^\s*-\s+run:/ : /^\s*run:/).test(l))
        if (runAt >= 0) {
          const run = body[runAt]!
          if (/run:\s*[|>][-+]?\s*$/.test(run)) {
            const next = body[runAt + 1] ?? ''
            body.splice(runAt + 1, 0, `${' '.repeat(next.search(/\S/) > 0 ? next.search(/\S/) : step.indent + 4)}${GUARD_CALL}`)
          } else body[runAt] = run.replace(/run:\s*/, `run: ${GUARD_CALL} && `)
        }
      }
      lines.splice(step.start, step.end - step.start, ...body)
    }
    writeFileSync(join(root, wfRel), lines.join('\n'))
    changed.add(wfRel)
  }

  // 5. The guard and its map.
  mkdirSync(join(root, '.github'), { recursive: true })
  if (!existsSync(join(root, GUARD)) || readFileSync(join(root, GUARD), 'utf8') !== GUARD_SOURCE) { writeFileSync(join(root, GUARD), GUARD_SOURCE); changed.add(GUARD) }
  const mapText = `${JSON.stringify(map, null, 2)}\n`
  if (!existsSync(join(root, MAP)) || readFileSync(join(root, MAP), 'utf8') !== mapText) { writeFileSync(join(root, MAP), mapText); changed.add(MAP) }
  return { changed: [...changed].sort(), left: scan(root) }
}

function report(root: string, list: Finding[]): void {
  for (const f of list) console.log(`  ${f.fixable ? '·' : '✗'} ${f.file}:${f.line} [${f.kind}] ${f.detail}`)
  console.log(`main-ci: ${root} — ${list.length} finding(s), ${list.filter((f) => !f.fixable).length} the codemod cannot rewrite`)
}

const roots = () => {
  const named = process.argv.slice(2).filter((a) => !a.startsWith('-') && existsSync(join(a, '.git')))
  return named.length ? named : [process.cwd()]
}

/** `npm run verify:main-ci` — the gate. */
export function assertMainCi(): void {
  const root = process.cwd()
  const list = scan(root)
  report(root, list)
  if (list.length) {
    console.error(`✗ main-ci: a deploy can run outside CI on ${defaultBranch(root)} — run \`npm run codemod:main-ci\``)
    process.exit(1)
  }
  console.log(`✓ main-ci: every deploy lands on ${defaultBranch(root)} and runs from CI there`)
}

/** `npm run codemod:main-ci [-- <repo> …]` — rewrite this repository, or each one named. */
export function runCodemod(): void {
  for (const root of roots()) {
    const { changed, left } = codemod(root)
    console.log(`codemod main-ci: ${root} — changed ${changed.length ? changed.join(', ') : 'nothing'}`)
    report(root, left)
  }
}

/** `npm run scan:main-ci -- <repo> …` — read-only. */
export function runScan(): void {
  for (const root of roots()) report(root, scan(root))
}
