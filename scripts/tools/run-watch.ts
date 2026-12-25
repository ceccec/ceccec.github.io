/**
 * run-watch — the release run's verdict, recorded as a receipt instead of asked for by hand.
 *
 * WHY. For a day and a night the only way to learn what a release run decided was to ask `gh` again and again, and
 * each answer lived only in a terminal. A refusal that is not written down has to be remembered, and a memory is not
 * evidence. This tool makes the run's end a receipt: one line per run, appended to
 * scripts/verify/receipts/release-runs.jsonl, carrying the sha that was pushed, the run's id and conclusion, every
 * tree gate it refused with its counterexample, and what the world held afterwards — the tag and the published npm
 * version. Nothing is phrased: every field is the answer of `gh`, `git ls-remote` or `npm view`.
 *
 * WHY A HOOK, AND WHY AFTER. Git has no post-push hook, so .githooks/pre-push holds the refs it was handed, runs the
 * cluster gate with them, and only when that gate exits zero detaches this watcher. A refused push therefore starts
 * nothing. The watcher's first act is to wait for origin's ref to actually carry the sha: until the remote moves,
 * there is no run to watch, and a push can still fail after the gate allows it.
 *
 * It never decides anything about the tree and no gate depends on it. It only writes down what happened, so that the
 * next question about a run is answered by reading, not by polling.
 */
import { appendFileSync, existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'

const sh = (cmd: string, args: readonly string[], cwd: string): string => {
  const r = spawnSync(cmd, [...args], { cwd, encoding: 'utf8', timeout: 180_000 })
  return typeof r.stdout === 'string' ? r.stdout.trim() : ''
}

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

/** The row this tool appends: every field measured, none composed. */
export type RunRow = {
  readonly at: string
  readonly sha: string
  readonly runId: string
  readonly name: string
  readonly conclusion: string
  readonly refusals: readonly string[]
  readonly tagV: string
  readonly npmVersion: string
  readonly waitedSeconds: number
}

/** The run of the given name whose head is this sha, as gh lists it; empty when none has appeared yet. */
export function runFor(root: string, sha: string, prefix: string): { id: string; name: string } {
  const out = sh('gh', ['run', 'list', '--limit', '20', '--json', 'databaseId,headSha,name'], root)
  if (out === '') return { id: '', name: '' }
  const rows = JSON.parse(out) as { databaseId: number; headSha: string; name: string }[]
  const hit = rows.find((r) => r.headSha.startsWith(sha) && r.name.startsWith(prefix))
  return hit === undefined ? { id: '', name: '' } : { id: String(hit.databaseId), name: hit.name }
}

/** Every refusal the run's log states, deduplicated, in the log's own words. */
export function refusalsOf(root: string, id: string): readonly string[] {
  const log = sh('gh', ['run', 'view', id, '--log'], root)
  const found = new Set<string>()
  for (const line of log.split('\n')) {
    const m = /(COUNTEREXAMPLES: .*|tree gate\(s\) refused: .*|✗ verify:[a-z-]+ .*)/.exec(line)
    if (m !== null) found.add(m[1].slice(0, 300))
  }
  return [...found]
}

export async function runRunWatch(root: string = process.cwd()): Promise<number> {
  const arg = (k: string): string => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? ''
  const sha = arg('sha')
  if (sha === '') {
    process.stdout.write('  run-watch: pass --sha=<the sha that was pushed>\n')
    return 2
  }
  const prefix = arg('name') === '' ? 'Release' : arg('name')
  const limit = Number(arg('minutes') === '' ? '90' : arg('minutes')) * 60_000
  const started = Date.now()

  // The remote must carry the sha before there is anything to watch: the gate may pass and the push still fail.
  while (Date.now() - started < limit) {
    if (sh('git', ['ls-remote', 'origin', 'refs/heads/main'], root).startsWith(sha.slice(0, 7))) break
    await sleep(15_000)
  }

  let run = runFor(root, sha, prefix)
  while (run.id === '' && Date.now() - started < limit) {
    await sleep(20_000)
    run = runFor(root, sha, prefix)
  }
  if (run.id === '') return 1

  while (sh('gh', ['run', 'view', run.id, '--json', 'status', '--jq', '.status'], root) !== 'completed') {
    if (Date.now() - started > limit) return 1
    await sleep(60_000)
  }
  const conclusion = sh('gh', ['run', 'view', run.id, '--json', 'conclusion', '--jq', '.conclusion'], root)
  const row: RunRow = {
    at: new Date().toISOString(),
    sha,
    runId: run.id,
    name: run.name,
    conclusion,
    refusals: conclusion === 'success' ? [] : refusalsOf(root, run.id),
    tagV: sh('git', ['ls-remote', '--tags', '--refs', 'origin'], root).includes('v1.6.0') ? 'v1.6.0' : '',
    npmVersion: sh('npm', ['view', '@ceccec/double-torus', 'version'], root),
    waitedSeconds: Math.round((Date.now() - started) / 1000),
  }
  const dir = join(root, 'scripts', 'verify', 'receipts')
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
  appendFileSync(join(dir, 'release-runs.jsonl'), `${JSON.stringify(row)}\n`)
  process.stdout.write(`  run ${row.runId} ${row.conclusion} · npm ${row.npmVersion} · tag ${row.tagV === '' ? 'none' : row.tagV}\n`)
  for (const r of row.refusals) process.stdout.write(`  ${r}\n`)
  return conclusion === 'success' ? 0 : 1
}
