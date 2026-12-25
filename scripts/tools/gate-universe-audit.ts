/**
 * WHAT THE PUSH GATE DOES NOT RUN (owner, 2026-12-25: "v1.6.0!!!!").
 *
 * .githooks/cluster-gate.mjs carries a hand-written COMMIT_GATES list of 48 names and prints
 * "N/N strict gates passed with zero gaps". Both halves are true of the names in that list and silent about every
 * gate outside it: package.json defines 101, so 52 of them — verify:cnsa among them, which refuses right now with
 * four named debts — have never run in a commit or a push. A release cut on that sentence would be cut on a count
 * of the list, not of the tree.
 *
 * ONE GATE IN THE UNIVERSE READS THIS TOOL'S OWN OUTPUT. verify:release asks whether the universe was measured on
 * the current inputs, so inside a run of this audit it necessarily reads the receipt of the PREVIOUS run and
 * reports stale whenever the sources have moved since. That is a lag, not a lie, and it fixes the order rather
 * than needing a fix: commit the code, measure the universe, then cut. Measuring before committing keys the
 * receipt to trees that the commit then replaces.
 *
 * This tool runs the universe as package.json defines it, one npm script per gate, and writes what each one
 * actually answers to .vitepress/receipts/gate-universe.json. It decides nothing and enrols nothing: it is the
 * measurement that has to exist before anyone widens the list, because enrolling 52 unmeasured gates at once would
 * wedge every commit in the tree and teach the next reader that the gates are the enemy.
 */
import { execFile, execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpus } from 'node:os'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)
const RECEIPT = '.vitepress/receipts/gate-universe.json'

/** The gates package.json defines, by the same rule the enforcement layer uses, minus the two aggregates. */
export const universeOf = (scripts: Record<string, string>): string[] =>
  Object.keys(scripts)
    .filter((k) => /^(verify(:|$)|enforcement:|manifest:check$)/u.test(k))
    .filter((k) => k !== 'verify:all' && k !== 'verify:stream')
    .sort()

/** The names the push gate actually runs, read from the hook rather than assumed. */
export const listedOf = (hook: string): string[] => {
  const i = hook.indexOf('const COMMIT_GATES')
  const j = hook.indexOf(']', i)
  return i < 0 ? [] : [...hook.slice(i, j).matchAll(/'([^']+)'/gu)].map((m) => m[1])
}

/**
 * The git object names of what the gates READ — and NOT of what they write.
 *
 * This keyed on the tree object of each source folder, `HEAD:scripts` and the rest. Two of those folders
 * CONTAIN the receipts the gates themselves write: scripts/verify/receipts/ (quantum-runs.jsonl,
 * release-runs.jsonl, reads/) and lean/vectors/receipts/. So a gate run changed the tree the measurement
 * was keyed to, and the measurement went stale the moment anything ran — verify:release then refused with
 * "measured before scripts last changed", pointing at a receipt that described the code exactly.
 *
 * Measured 2026-12-25: commit 667d8d6b touched one data file and one run log, no code at all, and the
 * 99-of-101 measurement taken minutes earlier was declared stale. Running the audit again would have
 * written its own log into the same folder and restaled it. An unreachable release, from a key that
 * watched its own output.
 *
 * That is the GATE_WRITTEN defect of .githooks/cluster-gate.mjs one layer up, and it is this repository's
 * standing shape: an instrument measuring a surface it is itself writing to. So the key is the CODE —
 * every blob under the folder except those on a `receipts` path — listed by git and digested, never the
 * folder object. A receipt cannot restale the measurement that produced it.
 */
const GATE_WRITTEN_PATH = /(^|\/)receipts(\/|$)/u

export const inputDigest = (root: string): Record<string, string> => {
  const git = (args: readonly string[]): string => {
    try { return execFileSync('git', [...args], { cwd: root, encoding: 'utf8' }) } catch { return '' }
  }
  const codeOf = (dir: string): string => {
    const lines = git(['ls-tree', '-r', 'HEAD', '--', dir]).split('\n').filter(Boolean)
      .filter((l) => !GATE_WRITTEN_PATH.test(l.split('\t')[1] ?? ''))
    if (!lines.length) return 'absent'
    return createHash('sha384').update(lines.sort().join('\n')).digest('hex').slice(0, 40)
  }
  const blob = (ref: string): string => git(['rev-parse', ref]).trim() || 'absent'
  return { src: codeOf('src'), scripts: codeOf('scripts'), lean: codeOf('lean'), packageJson: blob('HEAD:package.json') }
}

export const auditGateUniverse = async (root: string): Promise<void> => {
  const scripts = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).scripts as Record<string, string>
  const hook = readFileSync(join(root, '.githooks/cluster-gate.mjs'), 'utf8')
  const universe = universeOf(scripts)
  const listed = new Set(listedOf(hook))

  const results: { gate: string; listed: boolean; exit: number; ms: number; tail: string }[] = []
  const lanes = Math.min(Math.max(2, cpus().length), universe.length)
  let next = 0
  const worker = async (): Promise<void> => {
    for (;;) {
      const i = next++
      if (i >= universe.length) return
      const gate = universe[i]
      const started = Date.now()
      try {
        await run('npm', ['run', gate], { cwd: root, maxBuffer: 64 * 1024 * 1024, timeout: 900_000 })
        results.push({ gate, listed: listed.has(gate), exit: 0, ms: Date.now() - started, tail: '' })
      } catch (error) {
        const e = error as { code?: number; stdout?: string; stderr?: string }
        const text = `${e.stdout ?? ''}${e.stderr ?? ''}`
        const refusal = text.split('\n').filter((l) => /✗|refus|Error|assert|above the recorded|owed/u.test(l)).slice(-2)
        results.push({
          gate, listed: listed.has(gate), exit: typeof e.code === 'number' ? e.code : 1,
          ms: Date.now() - started, tail: refusal.join(' · ').slice(0, 200),
        })
      }
      process.stdout.write(`${results.length}/${universe.length} `)
    }
  }
  await Promise.all(Array.from({ length: lanes }, worker))

  const ordered = [...results].sort((a, b) => a.gate.localeCompare(b.gate))
  const failing = ordered.filter((r) => r.exit !== 0)
  mkdirSync(join(root, '.vitepress/receipts'), { recursive: true })
  writeFileSync(join(root, RECEIPT), `${JSON.stringify({
    phase: 'gate-universe', measuredAt: new Date().toISOString(),
    // WHAT THE GATES READ, NOT THE WHOLE TREE. Keying this to HEAD^{tree} made the receipt stale the moment it was
    // committed, because the receipt is itself part of that tree — the same self-invalidating loop that kept nine
    // commits unpushed behind a run log the gate had written. These four cover every input a gate reads and no
    // output any gate writes, so writing or committing this file does not disturb them.
    inputs: inputDigest(root),
    universe: universe.length, listedInPushGate: listed.size,
    neverRunByThePushGate: universe.filter((g) => !listed.has(g)).length,
    passing: ordered.length - failing.length, failing: failing.length,
    failingListed: failing.filter((r) => r.listed).length,
    failingUnlisted: failing.filter((r) => !r.listed).length,
    gates: ordered,
    says: 'The push gate prints a count of its own list. This is a count of the tree.',
  }, null, 2)}\n`, 'utf8')

  console.log(`\n\n  universe ${universe.length} · listed ${listed.size} · never run by the push gate ${universe.filter((g) => !listed.has(g)).length}`)
  console.log(`  passing ${ordered.length - failing.length} · failing ${failing.length} (listed ${failing.filter((r) => r.listed).length}, unlisted ${failing.filter((r) => !r.listed).length})\n`)
  for (const r of failing) console.log(`  ✗ ${r.gate.padEnd(28)} exit ${r.exit} ${r.listed ? '[listed]' : '[unlisted]'} ${r.tail}`)
}
