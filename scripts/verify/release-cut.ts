/**
 * CUT ON GREEN ONLY — AND "GREEN" IS A COMBINATION, NOT A SEQUENCE OF IFS.
 *
 * A v*.*.* tag fires two publishing workflows at once: publish-package.yml puts the kernel on a registry
 * and zenodo-publish.yml mints a DOI that can never be edited. Nothing gated the tag itself, so the tag was
 * the one step in the release with no precondition — and the record shows it: of eight tag runs, four
 * publishes failed and the most recent Zenodo deposit (v1.5.0) failed too. The remedy is not another
 * sequential script that exits at the first problem; it is a READINESS MATRIX, so a refusal names every red
 * cell at once instead of the first one encountered.
 *
 * The matrix is the cross product of two axes that already compute:
 *
 *   CONDITION × SURFACE  —  tested · stable · formulated · sealed   ×   repo · npm · zenodo · git
 *
 * Each cell is a predicate over something measured elsewhere, never a fresh judgement, and the tag is the
 * CONJUNCTION of the cells. That is what makes "green" a single computed value rather than a habit.
 *
 * NOTHING HERE PUSHES. It prints the tag it WOULD cut and refuses without --push, because the tag mints an
 * immutable record and that decision is the author's. --push is the author's hand on the same computation,
 * not a different one.
 */

import { existsSync, readdirSync, readFileSync, appendFileSync } from 'node:fs'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { conceptRecordFromCitation, citationVersion, declaredVersions, npmLive, zenodoLive, taggedVersions, dated, byVersion } from './release-live.ts'
import { latestReceipt } from './status.ts'
import { citationCff } from '../../src/quantum/dist/readme/index.ts'

type Cell = { readonly condition: string; readonly surface: string; readonly holds: boolean | null; readonly says: string }

const git = (...args: string[]) => String(spawnSync('git', args, { encoding: 'utf8', timeout: 60_000 }).stdout ?? '').trim()
/**
 * THE ROSTER IS NOT RUN TWICE OVER ONE TREE, AND THE CUT WAS DOING EXACTLY THAT.
 *
 * `verify:all` chains 57 gates and costs about 818 seconds. The land runs them, commits, and minutes later
 * the cut runs them again over the identical commit — 818 of a 917-second cut spent recomputing a settled
 * answer, which is most of what a release costs. verify:stream now reproduces a clean gate from a receipt
 * over the same tree, but the cut does not go through the stream, so none of that reached the release path.
 *
 * It does now: if a receipt exists over THIS tree in which every gate came back clean, the roster is
 * reproduced rather than re-run. The key is sound for the same reason it is sound in the stream — the tree
 * digest covers src, scripts AND the .vitepress sources, so an edited gate moves the tree exactly as an
 * edited subject does, and a stale gate can never be skipped against an unmoved tree.
 *
 * ONLY A FULLY CLEAN RECEIPT REPRODUCES. A receipt carrying a violation says the tree failed, and a cut
 * must never read that as permission; it re-runs so the failure is seen live. And a reproduction says so in
 * the cell rather than borrowing the word "green" from work it did not do.
 */
const rosterReproduced = (root: string): string | null => {
  // ONLY A FULLY CLEAN RECEIPT REPRODUCES — the receipt is read once, by status.latestReceipt, for this and the live cells.
  const r = latestReceipt(root)
  return r && r.violated.length === 0 && r.notRun.length === 0 && r.clean === r.gates ? r.address : null
}
/** THE LIVE AXIS OF THE CROSS. The stream refuses on TREE gates (what a land settles) and reports LIVE surfaces
 *  (registries, archives, deployments — what the tag settles). Those surfaces gate the tag HERE, as cells: red if the
 *  receipt refused them, UNCHECKED when there is no receipt over this tree — never green by absence. */
const liveSurfaceCells = (root: string): Cell[] => {
  const r = latestReceipt(root)
  if (!r) return [{ condition: 'tested', surface: 'live', holds: null, says: 'no stream receipt over this tree — live surfaces UNCHECKED, not green (run verify:stream)' }]
  const live = Object.entries(r.surfaces).filter(([, s]) => s === 'live').map(([g]) => g)
  if (live.length === 0) return [{ condition: 'tested', surface: 'live', holds: null, says: `receipt ${r.address} names no live surface — the surface axis is UNCHECKED, not green` }]
  return live.map((g) => ({ condition: 'tested', surface: 'live', holds: !r.violated.includes(g), says: `npm run ${g} — a live record the tag settles${r.violated.includes(g) ? ` — REFUSED in receipt ${r.address}` : ` — clean in receipt ${r.address}`}` }))
}

const gate = (script: string, args: readonly string[] = []) => spawnSync('npm', ['run', script, ...args], { encoding: 'utf8', timeout: 1_800_000 }).status === 0

/**
 * THE GATES THE PUBLISH RUNS, READ FROM THE WORKFLOWS RATHER THAN LISTED HERE.
 *
 * v1.6.0 was cut against this matrix showing eight green cells, and both publishing workflows refused
 * within two minutes. The `tested` cell ran verify:release, which is what publish-package.yml runs;
 * zenodo-publish.yml runs mission:gate, check:types, verify:structure, theorems:verify, verify:all and
 * docs:build, and NONE of those were in the matrix, in verify:stream, or in land. The matrix tested ONE of
 * the publish's NINE pre-publish commands, so `green` was computed over the wrong set and the tag was cut
 * on a tree the publish had already decided against. Nothing was published — the Zenodo run died before
 * Create GitHub Release, so that step and the deposit were skipped — which is the only reason it was
 * recoverable.
 *
 * ADDING mission:gate TO A LIST HERE WOULD FIX THIS INSTANCE AND ROT THE SAME WAY. A hand list that
 * describes another file is the defect this repository keeps finding in its own instruments: the ISO word
 * boundary, run_gate's eight aliases, `registered === 18`, gateToBootstrap's twenty unrunnable names. So
 * the set is DERIVED. Every workflow a version tag fires is walked job by job, step by step, in order, and
 * each `npm run <script>` appearing BEFORE that job's first publishing step is a command the publish runs
 * before it publishes. Steps after it are post-publish verification — verify:release-live confirms the
 * release is LIVE in both records, and running it here would contradict the `unpublished` cells.
 *
 * HEREDOC BODIES ARE NOT COMMANDS, AND THE FIRST VERSION OF THIS COUNTED ONE. It reported ten, including an
 * `npm run verify` that is a line of a fenced code block inside the heredoc writing the release notes — a
 * reproduction instruction for a reader, never executed. A detector's own count is a claim, so the body of
 * every heredoc is skipped and the count is nine.
 */
export type PublishGate = { readonly gate: string; readonly args: readonly string[]; readonly workflow: string; readonly step: string }

const PUBLISHES = /npm\s+publish|pnpm\s+publish|gh\s+release\s+(create|upload)/

export function publishTimeGates(root: string = process.cwd()): PublishGate[] {
  const dir = join(root, '.github/workflows')
  let files: string[] = []
  try { files = readdirSync(dir).filter((f) => f.endsWith('.yml') || f.endsWith('.yaml')) } catch { return [] }
  const found: PublishGate[] = []
  for (const file of files.sort()) {
    let text = ''
    try { text = readFileSync(join(dir, file), 'utf8') } catch { continue }
    if (!/^on:/m.test(text) || !/^\s+tags:\s*$|^\s+tags:\s*\[/m.test(text)) continue
    let step = ''
    let published = false
    let heredoc: string | null = null
    for (const line of text.split('\n')) {
      if (heredoc !== null) { if (line.trim() === heredoc) heredoc = null; continue }
      const opens = /<<-?\s*'?([A-Za-z_][A-Za-z0-9_]*)'?/.exec(line)
      if (opens) { heredoc = opens[1] ?? null; continue }
      if (/^  [A-Za-z0-9_-]+:\s*$/.test(line)) { published = false; step = ''; continue }
      const named = /^\s*-\s*name:\s*(.+?)\s*$/.exec(line)
      if (named) { step = named[1] ?? ''; continue }
      if (PUBLISHES.test(line)) { published = true; continue }
      if (published) continue
      // THE ARGUMENTS ARE PART OF THE COMMAND, AND DROPPING THEM INVENTED A FAILURE. The first version
      // captured the script name alone, so `npm run build --prefix packages/double-torus` became
      // `npm run build` — which does not exist at the root, because that build lives in the package. The
      // matrix then refused a release on a red cell it had manufactured itself. A parser that rewrites the
      // command it claims to be checking is worse than no parser: it was right to refuse what it ran, and
      // what it ran was not what the publish runs.
      const ran = /npm\s+run\s+([A-Za-z0-9:_-]+)((?:\s+[^\s|&;]+)*)/.exec(line)
      if (ran?.[1]) found.push({ gate: ran[1], args: (ran[2] ?? '').trim().split(/\s+/).filter(Boolean), workflow: file, step })
    }
  }
  const seen = new Set<string>()
  return found.filter((g) => (seen.has(g.gate) ? false : (seen.add(g.gate), true)))
}

export async function releaseReadiness(root: string = process.cwd()): Promise<{ cells: Cell[]; version: string; green: boolean }> {
  const declared = declaredVersions(root)
  const version = declared[0]?.version ?? ''
  const citation = citationVersion(root)
  const concept = conceptRecordFromCitation(root)
  const pkg = String((JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { name?: string }).name ?? '')
  const npm = await npmLive(pkg)
  const zenodo = concept === null ? null : await zenodoLive(concept)
  const tagged = taggedVersions(root)

  const branch = git('rev-parse', '--abbrev-ref', 'HEAD')
  const dirty = git('status', '--porcelain').length > 0
  const head = git('rev-parse', 'HEAD')
  const upstream = git('rev-parse', '@{upstream}')

  // THE CITATION AS THE TAG WILL READ IT. verify:citation dates an untagged version by the commit that wrote it and a tagged
  // one by its tag, so a tree can be current before the tag and drifted after it: v1.6.2 was written 2026-10-03, carried
  // that date, was tagged 2026-12-04, and CI at the tag refused the very file the cut had passed. The tag lands on HEAD,
  // so its date is HEAD's — the file must already say what the gate will compute once the tag exists.
  const tagDay = git('log', '-1', '--format=%cs')
  const committedCitation = existsSync(join(root, 'CITATION.cff')) ? readFileSync(join(root, 'CITATION.cff'), 'utf8') : ''
  const citedOnceTagged = version.length > 0 && committedCitation === citationCff({ version, date: tagDay, tag: `v${version}` })
  const discovered = publishTimeGates(root)
  const cells: Cell[] = [
    // TESTED — every command the publish runs before it publishes, discovered from the workflows.
    // A PARSER THAT FINDS NOTHING MUST NOT READ AS GREEN: an empty set makes every derived cell vacuously
    // true and would certify a publish this matrix never tested, so the emptiness is its own red cell.
    { condition: 'tested', surface: 'workflows', holds: discovered.length > 0, says: discovered.length > 0 ? `${discovered.length} publish-time command(s) discovered from the tag-fired workflows — each is a cell below` : 'NO publish-time commands discovered — the workflow parser found nothing, so nothing below was tested' },
    ...discovered.map((g): Cell => {
      const reused = g.gate === 'verify:all' ? rosterReproduced(root) : null
      return { condition: 'tested', surface: g.workflow.replace(/\.ya?ml$/, ''),
        holds: reused !== null ? true : gate(g.gate, g.args),
        says: reused !== null
          ? `npm run ${g.gate} — REPRODUCED from receipt ${reused} over this exact tree, not re-run`
          : `npm run ${[g.gate, ...g.args].join(' ')} — ${g.step}` }
    }),
    // TESTED · LIVE — the surfaces the stream reports but does not refuse on; the tag is what they gate
    ...liveSurfaceCells(root),
    // STABLE — the tree is exactly what was measured, and it is the tree the world has
    { condition: 'stable', surface: 'git', holds: branch === 'main' && !dirty && head === upstream && head.length > 0, says: `on main=${branch === 'main'} clean=${!dirty} pushed=${head === upstream}` },
    { condition: 'stable', surface: 'repo', holds: new Set(declared.map((d) => d.version)).size === 1 && citation === version, says: `every package.json and CITATION.cff agree on ${version || '(none)'}` },
    { condition: 'stable', surface: 'citation', holds: citedOnceTagged, says: citedOnceTagged ? `CITATION.cff is what verify:citation computes once v${version} tags HEAD (${tagDay})` : `CITATION.cff is NOT what verify:citation will compute once v${version} tags HEAD (dated ${tagDay}) — bump the version in the commit you tag` },
    // FORMULATED — the identity laws, which are ratchets in verify:all and so already computed
    { condition: 'formulated', surface: 'repo', holds: gate('verify:titles'), says: 'every curated identity asserts a relation, none rests on a quotation' },
    // SEALED — the merkle seal over src, .vitepress and package.json
    { condition: 'sealed', surface: 'repo', holds: gate('verify:hashes'), says: 'the seal covers the tree it claims to cover' },
    // COMPLIANT — CNSA 2.0, processed by qpu and read here from its sealed receipts only; owed is red
    { condition: 'compliant', surface: 'cnsa', holds: gate('verify:cnsa'), says: 'every CNSA 2.0 suite qpu serves holds on every side (ACVP, native oracle, Merkle log, ML-DSA-87): .vitepress/receipts/cnsa.json' },
    // THE SURFACES THE TAG WILL WRITE TO — a version already live must not be re-cut
    // npmjs is NOT a surface the tag writes to — no workflow targets it and no NPM_TOKEN exists, so 1.4.0
    // and 1.5.0 got there by hand. Reported so the manual step is visible, never gating the tag on it.
    { condition: 'unpublished', surface: 'npmjs*', holds: npm === null ? null : !npm.versions.includes(version), says: npm === null ? 'registry unreachable — UNCHECKED, not green' : `${version} not yet on npmjs (has ${npm.versions.length}) — *manual, no workflow publishes here` },
    { condition: 'unpublished', surface: 'zenodo', holds: zenodo === null ? null : !zenodo.includes(version), says: zenodo === null ? 'archive unreachable — UNCHECKED, not green' : `${version} not yet archived (has ${zenodo.length})` },
    { condition: 'unpublished', surface: 'git', holds: !tagged.includes(version), says: `v${version} is not already a tag` },
  ]
  return { cells, version, green: cells.every((c) => c.holds === true) }
}

export async function runReleaseCutExit(root: string = process.cwd(), argv: readonly string[] = []): Promise<number> {
  const { cells, version, green } = await releaseReadiness(root)
  const width = Math.max(...cells.map((c) => c.condition.length))
  console.log(`  release readiness for ${version || '(no version declared)'}\n`)
  console.log('  condition      surface  state      says')
  for (const c of cells) {
    const state = c.holds === null ? 'UNCHECKED' : c.holds ? 'green' : 'RED'
    console.log(`  ${c.condition.padEnd(width + 2)} ${c.surface.padEnd(8)} ${state.padEnd(10)} ${c.says}`)
  }
  const red = cells.filter((c) => c.holds !== true)
  console.log('')
  if (!green) {
    console.log(`  REFUSED — ${red.length} cell(s) are not green. A tag fires npm publish AND an immutable DOI deposit,`)
    console.log('  so it is cut on green only. Every red cell is listed above, not just the first.')
    return 1
  }
  if (!argv.includes('--push')) {
    console.log(`  GREEN — every cell holds. This would cut and push v${version}.`)
    console.log('  Nothing was pushed: the tag mints a record that cannot be edited, so it needs --push.')
    return 0
  }
  const tag = `v${version}`
  const made = spawnSync('git', ['tag', '-a', tag, '-m', `release ${tag}`], { encoding: 'utf8' })
  if ((made.status ?? 1) !== 0) { console.log(`  git tag refused: ${String(made.stderr ?? '').trim()}`); return 1 }
  const pushed = spawnSync('git', ['push', 'origin', tag], { encoding: 'utf8' })
  if ((pushed.status ?? 1) !== 0) { console.log(`  git push refused: ${String(pushed.stderr ?? '').trim()}`); return 1 }
  console.log(`  cut and pushed ${tag} — publish-package.yml and zenodo-publish.yml now run against a green tree`)
  return 0
}

/** A RELEASE IS A BUMP ABOVE EVERY RECORD. True iff `version` is strictly greater (numeric) than every
 *  non-dated entry of `published` — dated seals (calendar-major tags) are not package versions and never
 *  gate a release. An empty published set is the first release, which is always a release. */
export function isReleaseVersion(version: string, published: readonly string[]): boolean {
  return published.filter((p) => !dated(p)).every((p) => byVersion(version, p) > 0)
}

/** UNREACHABLE RECORDS ARE NOT "THE VERSION IS HIGHER". `published === null` means a record could not be read,
 *  and a release decided against an unknown record could re-mint or mint on a false absence — so never release. */
export function decideRelease(version: string, published: readonly string[] | null): { release: boolean; reason: string } {
  if (published === null) return { release: false, reason: 'records unchecked' }
  const release = isReleaseVersion(version, published)
  return { release, reason: release ? `${version} is above every published version` : `${version} is not above every published version` }
}

/** IS THIS PUSH A RELEASE? Reads the root declared version, gathers the live npm and Zenodo records, and
 *  decides. Either record unreachable → `null` to decideRelease → no release (never mint on an unknown record). */
export async function isReleasePush(root: string = process.cwd()): Promise<{ release: boolean; version: string; reason: string }> {
  const version = declaredVersions(root)[0]?.version ?? ''
  const pkg = String((JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { name?: string }).name ?? '')
  const concept = conceptRecordFromCitation(root)
  const npm = await npmLive(pkg)
  const zenodo = concept === null ? null : await zenodoLive(concept)
  const published = npm && zenodo ? [...npm.versions, ...zenodo] : null
  const { release, reason } = decideRelease(version, published)
  return { release, version, reason }
}

/** A STRAGGLER IS A TAG THAT FIRED AND NEVER ARRIVED. The pure selector: a version-shaped tag that is NOT a
 *  dated seal, is absent from BOTH records (present in either — even one — is live and never a candidate),
 *  and is strictly below the root version (a higher declared version carries it forward; at/above root is
 *  not superseded). This is the whole guardrail, kept pure so it is unit-testable away from gh/git. */
export function stragglersToReconcile(input: {
  tags: readonly string[]
  npmVersions: readonly string[] | null
  zenodoVersions: readonly string[] | null
  rootVersion: string
}): string[] {
  // UNREACHABLE IS NOT ABSENT. npmLive/zenodoLive return null on any outage (timeout, 4xx/5xx — Zenodo's
  // user-agent refusal is a documented, expected mode). A null record read as "holds no versions" would make
  // a transient hiccup delete live refs, so either record null ⇒ decline to select ANY candidate. Matches the
  // detection guard (decideRelease(null) → no release) and the whole codebase's "offline is a skip, not a pass".
  if (input.npmVersions === null || input.zenodoVersions === null) return []
  const inNpm = new Set(input.npmVersions)
  const inZenodo = new Set(input.zenodoVersions)
  return input.tags.filter((t) => !dated(t) && !inNpm.has(t) && !inZenodo.has(t) && byVersion(t, input.rootVersion) < 0)
}

/** REMOVE THE SUPERSEDED-AND-ABSENT STRAGGLERS. Dry-run by default (returns the plan, touches nothing). In
 *  apply mode, for each straggler: delete its GitHub Release and bound tag (gh --cleanup-tag), then the origin
 *  tag ref and the local tag — each tolerant of "already gone". Only refs the pure selector passes are ever
 *  touched, so a ref live in any record cannot be deleted here. */
export async function reconcileStragglers(root: string = process.cwd(), opts: { apply: boolean } = { apply: false }): Promise<{ removed: string[]; planned: string[] }> {
  const concept = conceptRecordFromCitation(root)
  const pkg = String((JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { name?: string }).name ?? '')
  const npm = await npmLive(pkg)
  const zenodo = concept === null ? null : await zenodoLive(concept)
  const planned = stragglersToReconcile({
    tags: taggedVersions(root),
    npmVersions: npm?.versions ?? null,
    zenodoVersions: zenodo,
    rootVersion: declaredVersions(root)[0]?.version ?? '',
  })
  if (!opts.apply) return { removed: [], planned }
  const removed: string[] = []
  for (const v of planned) {
    const tag = `v${v}`
    spawnSync('gh', ['release', 'delete', tag, '--cleanup-tag', '--yes'], { cwd: root, encoding: 'utf8' })
    spawnSync('git', ['push', 'origin', `:refs/tags/${tag}`], { cwd: root, encoding: 'utf8' })
    spawnSync('git', ['tag', '-d', tag], { cwd: root, encoding: 'utf8' })
    removed.push(v)
  }
  return { removed, planned }
}

/** The three tag effects the cut needs, named so they can be injected (a recorder in tests, real git in prod). */
export type TagOps = {
  create: (tag: string) => void
  delete: (tag: string) => void
  push: (tag: string) => void
}

export type CutDeps = {
  detect: () => Promise<{ release: boolean; version: string; reason: string }>
  tagExists: (tag: string) => boolean
  reconcile: (apply: boolean) => Promise<unknown>
  verify: () => Promise<boolean>
  tag: TagOps
}

/** THE TRANSACTIONAL CUT — VERIFY BEFORE THE TAG. detect decides; a non-release is a clean no-op. On a
 *  release whose tag does NOT already exist (an existing tag is a release already cut — pending publish is
 *  publish.yml's recovery, not a reason to re-cut or to crash on `git tag` refusing a duplicate): reconcile
 *  the superseded-and-absent stragglers, then VERIFY with no tag yet created. The roster
 *  is judged exactly as the terminal `runReleaseCutExit` judges it — tag absent, so `unpublished/git` holds,
 *  the citation cell is SIMULATED against the tagged form, and `verify:all` REPRODUCES from a clean receipt
 *  (verify owns any receipt seeding it needs — see runAutonomousReleaseExit). Red ⇒ no tag is ever created,
 *  nothing reaches origin. Green ⇒ create the tag and push it; a failed push deletes the just-created local
 *  tag so origin is never left with a tag the cut could not complete. The live verify:citation /
 *  verify:release-live run post-push in publish.yml, where the tag is real. */
export async function runAutonomousCut(root: string = process.cwd(), deps: CutDeps): Promise<{ released: boolean; version: string; pushed: boolean; releaseIntended: boolean }> {
  const decided = await deps.detect()
  if (!decided.release) return { released: false, version: decided.version, pushed: false, releaseIntended: false }
  const tag = `v${decided.version}`
  // ALREADY CUT ⇒ CLEAN NO-OP. The version reads as a release (above every record) but its tag already
  // exists — the cut happened and the publish did not arrive (a stuck tag). Re-cutting would reconcile,
  // verify, and then `git tag -a` would refuse the duplicate and crash the job; completing a stuck tag is
  // publish.yml's recovery path (re-run with that version), not the autonomous cut's. Step aside quietly.
  if (deps.tagExists(tag)) return { released: false, version: decided.version, pushed: false, releaseIntended: false }
  await deps.reconcile(true)
  const green = await deps.verify()
  if (!green) return { released: false, version: decided.version, pushed: false, releaseIntended: true }
  deps.tag.create(tag)
  try {
    deps.tag.push(tag)
  } catch {
    deps.tag.delete(tag)
    return { released: true, version: decided.version, pushed: false, releaseIntended: true }
  }
  return { released: true, version: decided.version, pushed: true, releaseIntended: true }
}

/** THE CUT WIRED TO REAL EFFECTS, and the workflow's entry point. Binds isReleasePush, reconcileStragglers and
 *  the live readiness roster into runAutonomousCut, with a git TagOps. Emits `released` (true only when a tag
 *  actually reached origin — the publish job gates on it) and `version` to $GITHUB_OUTPUT. Returns 1 when a
 *  green cut failed to push, else 0. */
const PROBE = "const c=require('node:crypto'),f=require('node:fs');const h=(p)=>{try{return c.createHash('sha256').update(f.readFileSync(p)).digest('hex').slice(0,32)}catch{return 'ABSENT'}};const r=JSON.parse(f.readFileSync('public/quantum-receipt.json','utf8'));const m=f.readFileSync('README.md','utf8');console.log('  PROBE readme sha256:   '+h('README.md'));console.log('  PROBE witnesses sha256:'+h('.vitepress/data/proof-witnesses.json'));console.log('  PROBE uuid:            '+r.uuid);console.log('  PROBE certificate:     '+r.certificateSha384.slice(0,32));console.log('  PROBE readme bytes:    '+m.length+' · carries it '+(m.includes(r.certificateSha384)?'YES':'NO')+' · block '+(m.includes('<!-- quantum-receipt:start -->')?'present':'GONE'));"

export async function runAutonomousReleaseExit(root: string = process.cwd(), _argv: readonly string[] = []): Promise<number> {
  const version = declaredVersions(root)[0]?.version ?? ''
  const gitTag = (args: string[]): boolean => (spawnSync('git', args, { cwd: root, encoding: 'utf8' }).status ?? 1) === 0
  const tag: TagOps = {
    create: (t) => { if (!gitTag(['tag', '-a', t, '-m', `release ${t}`])) throw new Error(`git tag ${t} refused`) },
    delete: (t) => { gitTag(['tag', '-d', t]) },
    push: (t) => { if (!gitTag(['push', 'origin', t])) throw new Error(`git push ${t} refused`) },
  }
  // VERIFY OWNS THE RECEIPT SEED. releaseReadiness reproduces verify:all from a clean receipt over THIS tree
  // rather than running it live; a fresh CI checkout has none, and a clean receipt over a tagged-form
  // CITATION.cff tree can only be sealed with the tag present (else the live verify:citation is red). So seed
  // one: create the tag, run the stream (writes a tree-keyed receipt — verify:citation computes the tagged
  // artifact line and the roster goes clean), then delete the tag. The authoritative readiness below is then
  // judged with the tag ABSENT, reproducing that receipt — verify before tag, as the terminal path does.
  const verify = async (): Promise<boolean> => {
    const t = `v${version}`
    gitTag(['tag', '-a', t, '-m', `release ${t}`])
    // THE RECEIPT IS CUT INSIDE THE WINDOW THAT IS VERIFIED, WITH THE TAG PRESENT. The certificate is taken over
    // this tree, and README carries it; docs:build regenerates README from src/quantum/dist/readme and drops the
    // block receipt.ts appends, so a receipt cut before the build — or before the tag — describes another tree.
    // Seven release runs refused here with "receipt.matches-the-build: FALSE — 1 counterexample(s)", and once the
    // refusal carried its evidence it said which: README.md does not carry this build's certificateSha384. The
    // gate held as a step of its own and refused inside this call, in the same job, with nothing writing between
    // them — so what moved is the window, which is the one thing this line puts right.
    spawnSync('npm', ['run', 'receipt'], { cwd: root, encoding: 'utf8', stdio: 'inherit' })
    // THE TREE AS IT STANDS AT THE INSTANT THAT IS JUDGED, printed so the two environments can be compared byte for
    // byte instead of reasoned about. On this machine, over the tree this commit carries: README sha256 18d3ce7a760af45b,
    // witnesses sha256 875bd966287d8602, uuid 98184b29-1ee8-829b-9f55-784424a95e09, certificate c309f761449615e4,
    // 61940 bytes, the block 34 lines. The first reading of this probe, before enforcement:trinity stopped writing
    // README whole, was README dea589ce71e4ca27 / witnesses 01d6a1fe342f2654 / certificate 89f41a09e2d63ce4 over
    // 61940 bytes; regenerating the witnesses moved the certificate, which is what it is taken over.
    spawnSync('node', ['-e', PROBE], { cwd: root, encoding: 'utf8', stdio: 'inherit' })
    spawnSync('npm', ['run', 'verify:stream'], { cwd: root, encoding: 'utf8', stdio: 'inherit' })
    gitTag(['tag', '-d', t])
    return (await releaseReadiness(root)).green
  }
  const result = await runAutonomousCut(root, {
    detect: () => isReleasePush(root),
    tagExists: (t) => gitTag(['rev-parse', '-q', '--verify', `refs/tags/${t}`]),
    reconcile: (apply) => reconcileStragglers(root, { apply }),
    verify,
    tag,
  })
  const out = process.env.GITHUB_OUTPUT
  if (out) appendFileSync(out, `released=${result.pushed}\nversion=v${result.version}\n`)
  console.log(`  autonomous cut: intended=${result.releaseIntended} released=${result.released} version=v${result.version} pushed=${result.pushed}`)
  // A WITHHELD RELEASE MUST NOT READ AS A QUIET PASS. An ordinary push (releaseIntended=false) exits 0 in
  // silence. But a push that DID raise the version above every record and still did not land a tag — because
  // the roster was not green, or the push failed — is a release that was intended and did not happen; it exits
  // non-zero with an annotation, so it shows red beside the green deploy rather than hiding behind it. (The
  // same honesty as publish.yml's "a skipped deposit must not read as a completed one".)
  if (result.releaseIntended && !result.pushed) {
    console.log(`::error::release v${result.version} was intended (version is above every published record) but no tag reached origin — the roster was not green or the push failed. See the cut log above. No release was made.`)
    return 1
  }
  return 0
}

/** TASK 2 SPEC — release detection: a bump above every non-dated published version, never on unreachable records. */
export function runReleaseDetectSpecExit(_root: string = process.cwd(), _argv: readonly string[] = []): number {
  const checks: [string, boolean][] = [
    ['dated excluded',        isReleaseVersion('1.5.2', ['1.4.0', '1.5.0', '1.5.1', '2026.8.4']) === true],
    ['already published',     isReleaseVersion('1.5.1', ['1.5.0', '1.5.1']) === false],
    ['not the highest',       isReleaseVersion('1.5.1', ['1.5.0', '1.5.2']) === false],
    ['first ever release',    isReleaseVersion('1.6.0', []) === true],
    ['records unreachable',   decideRelease('1.6.0', null).release === false],
    ['above all published',   decideRelease('1.6.0', ['1.5.0']).release === true],
  ]
  const bad = checks.filter(([, ok]) => !ok).map(([name]) => name)
  console.log(`release-detect: ${checks.length - bad.length}/${checks.length} ${bad.length === 0 ? '→ PASS' : `FAIL (${bad.join(', ')})`}`)
  return bad.length === 0 ? 0 : 1
}

/** TASK 3 SPEC — the pure straggler selector: not dated, absent from BOTH records, strictly below root.
 *  1.5.3 (zenodo-only) proves a ref live in exactly one record is never a candidate. */
export function runReconcileSpecExit(_root: string = process.cwd(), _argv: readonly string[] = []): number {
  const got = stragglersToReconcile({
    tags: ['1.5.0', '1.5.3', '1.6.0', '1.6.1', '1.7.0', '2026.8.4'],
    npmVersions: ['1.4.0', '1.5.0'],
    zenodoVersions: ['1.5.0', '1.5.3'],
    rootVersion: '1.6.2',
  })
  const want = ['1.6.0', '1.6.1']
  const fixtureOk = got.length === want.length && got.every((v, i) => v === want[i])
  // CRITICAL: a null record means UNREACHABLE, never "holds no versions" — selecting against it would read a
  // transient outage as absence and delete live refs. Either record null ⇒ no candidates at all.
  const npmDown = stragglersToReconcile({ tags: ['1.6.0', '1.6.1'], npmVersions: null, zenodoVersions: ['1.5.0'], rootVersion: '1.6.2' })
  const zenodoDown = stragglersToReconcile({ tags: ['1.6.0', '1.6.1'], npmVersions: ['1.5.0'], zenodoVersions: null, rootVersion: '1.6.2' })
  const nullOk = npmDown.length === 0 && zenodoDown.length === 0
  const ok = fixtureOk && nullOk
  console.log(`reconcile-select: [${got.join(', ')}] want [${want.join(', ')}] fixture=${fixtureOk} null-safe=${nullOk} → ${ok ? 'PASS' : 'FAIL'}`)
  return ok ? 0 : 1
}

/** TASK 4 SPEC — the cut is transactional and VERIFY-BEFORE-TAG: a red roster creates no tag at all, a green
 *  roster creates then pushes, and a non-release touches nothing. Injected deps + a TagOps recorder, no real
 *  git/gh/network. */
export async function runAutonomousCutRollbackSpecExit(_root: string = process.cwd(), _argv: readonly string[] = []): Promise<number> {
  const recorder = (into: string[]): TagOps => ({
    create: (t) => { into.push(`create ${t}`) },
    delete: (t) => { into.push(`delete ${t}`) },
    push: (t) => { into.push(`push ${t}`) },
  })
  // Case A: verify is RED → no tag is ever created, nothing is pushed (verify runs BEFORE the tag).
  const callsA: string[] = []
  const red = await runAutonomousCut(_root, {
    detect: async () => ({ release: true, version: '9.9.9', reason: 'test' }),
    tagExists: () => false,
    reconcile: async () => ({ removed: [], planned: [] }),
    verify: async () => false,
    tag: recorder(callsA),
  })
  const redOk = callsA.length === 0 && red.released === false && red.pushed === false && red.releaseIntended === true
  // Case B: verify is GREEN → create then push, in that order.
  const callsB: string[] = []
  const green = await runAutonomousCut(_root, {
    detect: async () => ({ release: true, version: '9.9.9', reason: 'test' }),
    tagExists: () => false,
    reconcile: async () => ({ removed: [], planned: [] }),
    verify: async () => true,
    tag: recorder(callsB),
  })
  const greenOk = callsB.join(',') === 'create v9.9.9,push v9.9.9' && green.released === true && green.pushed === true
  // Case C: detect says not a release → no tag is ever created (re-run / idempotency safety).
  const callsC: string[] = []
  const noRelease = await runAutonomousCut(_root, {
    detect: async () => ({ release: false, version: '1.5.1', reason: 'already published' }),
    tagExists: () => false,
    reconcile: async () => ({ removed: [], planned: [] }),
    verify: async () => true,
    tag: recorder(callsC),
  })
  const noReleaseOk = callsC.length === 0 && noRelease.released === false && noRelease.pushed === false && noRelease.releaseIntended === false
  // Case D: a release-shaped version whose tag ALREADY exists → clean no-op. The cut was already made and the
  // publish did not land; re-cutting must not reconcile, verify, or create (git tag would refuse the duplicate
  // and crash the job). Nothing is touched, and releaseIntended is false — this is not a withheld release, it
  // is an already-cut one whose completion is publish.yml's job, not a reason to show red.
  const callsD: string[] = []
  let verifiedD = false
  const already = await runAutonomousCut(_root, {
    detect: async () => ({ release: true, version: '1.5.1', reason: 'above all records' }),
    tagExists: (t) => t === 'v1.5.1',
    reconcile: async () => ({ removed: [], planned: [] }),
    verify: async () => { verifiedD = true; return true },
    tag: recorder(callsD),
  })
  const alreadyOk = callsD.length === 0 && verifiedD === false && already.released === false && already.pushed === false && already.releaseIntended === false
  const ok = redOk && greenOk && noReleaseOk && alreadyOk
  console.log(`autonomous-cut: red=${redOk}(${callsA.join('|')}) green=${greenOk}(${callsB.join('|')}) no-release=${noReleaseOk} tag-exists=${alreadyOk} → ${ok ? 'PASS' : 'FAIL'}`)
  return ok ? 0 : 1
}

/** TASK 5 SPEC — the trigger workflow and the publish workflow_call entry, asserted as text (logic stays in
 *  the folds above; these two files are the thin glue). */
export function runReleaseWorkflowSpecExit(root: string = process.cwd(), _argv: readonly string[] = []): number {
  const read = (p: string): string => { try { return readFileSync(join(root, p), 'utf8') } catch { return '' } }
  const rom = read('.github/workflows/release-on-main.yml')
  const pub = read('.github/workflows/publish.yml')
  const toolchain = read('.github/actions/verification-toolchain/action.yml')
  const usesToolchain = /uses:\s*\.\/\.github\/actions\/verification-toolchain/
  const checks: [string, boolean][] = [
    ['release-on-main exists',      rom.length > 0],
    ['on push branches main',       /on:/.test(rom) && /push:/.test(rom) && /branches:/.test(rom) && /\bmain\b/.test(rom)],
    ['concurrency group release',   /concurrency:/.test(rom) && /group:\s*release/.test(rom)],
    ['runs release:auto',           /release:auto/.test(rom)],
    ['publish gated on released',   /released\s*==\s*'true'/.test(rom)],
    ['publish.yml workflow_call',   /workflow_call:/.test(pub)],
    ['publish.yml keeps tag push',  /push:/.test(pub) && /tags:/.test(pub)],
    // CATCH IMMEDIATELY: every job that runs the full roster installs the SAME measurement toolchain from the
    // SAME source — a gate NOT MEASURED on one path but measured on another is exactly how v1.5.1/v1.6.2 cut red
    // tags. The composite is the single source; both roster jobs must reference it, or the gap silently reopens.
    ['toolchain composite exists',  /using:\s*composite/.test(toolchain) && /tectonic/.test(toolchain) && /yosys/.test(toolchain) && /elan|lean/i.test(toolchain)],
    ['cut job uses toolchain',      usesToolchain.test(rom)],
    ['publish prepare uses it',     usesToolchain.test(pub)],
  ]
  const bad = checks.filter(([, ok]) => !ok).map(([n]) => n)
  console.log(`release-workflow: ${checks.length - bad.length}/${checks.length} ${bad.length === 0 ? '→ PASS' : `FAIL (${bad.join(', ')})`}`)
  return bad.length === 0 ? 0 : 1
}
