/**
 * WHAT THE PUSH GATE DOES NOT RUN (owner, 2026-12-25: "v1.6.0!!!!").
 *
 * .githooks/cluster-gate.mjs carries a hand-written COMMIT_GATES list of 48 names and prints
 * "N/N strict gates passed with zero gaps". Both halves are true of the names in that list and silent about every
 * gate outside it: package.json defines 101, so 52 of them — verify:cnsa among them, which refuses right now with
 * four named debts — have never run in a commit or a push. A release cut on that sentence would be cut on a count
 * of the list, not of the tree.
 *
 * This tool runs the universe as package.json defines it, one npm script per gate, and writes what each one
 * actually answers to .vitepress/receipts/gate-universe.json. It decides nothing and enrols nothing: it is the
 * measurement that has to exist before anyone widens the list, because enrolling 52 unmeasured gates at once would
 * wedge every commit in the tree and teach the next reader that the gates are the enemy.
 */
import { execFile } from 'node:child_process'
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
