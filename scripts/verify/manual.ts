/**
 * MANUAL ONLY WHEN UPGRADING — THE CODEMOD AND ITS GATE.
 *
 * The author's rule, 2026-12-23: "always create utilities and tools first", then "gate codemod to allow
 * manual only when upgrading not manual".
 *
 * A bound in this repository is a measurement: a ratchet floor in scripts/verify/status.json, a count in
 * the crack ledger in src/3/7. Lowering one is safe, because a fall is monotone and the tree proves it.
 * RAISING one is not: it loosens the bound, and a loosened bound cannot be argued with afterwards — the
 * number says only that something grew, never what grew or why it was allowed to.
 *
 * `cracks:reconcile` already refuses a rise in the one place it writes ("a rise is not transcription:
 * account for the literal or name it"), and nothing held that line anywhere else. On 2026-12-23 five
 * wildcard counts were raised by hand in one commit — mountain/geometry, research, water/crypto,
 * water/encryption and src/3/7 itself — while not one of those files changed in it. The gate was green,
 * the ledger read as exact, and the only record of what had appeared was the number that absorbed it.
 *
 * So a rise is allowed only when the same change UPGRADES something: the file being measured changed, or
 * the ledger gained rows that name what arrived, or the gate that computes the floor changed. A rise with
 * none of those is a hand-transcription and is refused, and the codemod puts such a count back.
 *
 * One file, the three parts this repository gives every rule:
 *   scan     `npm run scan:manual`     — every rise since the last commit, and what accounts for it
 *   codemod  `npm run codemod:manual`  — restores every unaccounted rise to the value it had
 *   gate     `npm run verify:manual`   — the commit is refused while one stands unaccounted
 */

import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

/** A measured bound that may fall freely and rise only against an upgrade. */
export type Bound = { kind: 'ledger' | 'floor'; key: string; measures: string; was: number; now: number }
export type Rise = Bound & { accountedBy: string | null }

const LEDGER = 'src/3/7/index.ts'
const FLOORS = 'scripts/verify/status.json'

function git(root: string, args: readonly string[]): string {
  try {
    return execFileSync('git', [...args], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  } catch {
    return ''
  }
}

/** A count field may be written as arithmetic — `54 - 1 + 16 + 4`, `(58 + 27)` — which is the composition
 *  of the reading and is kept. Only the four operators and parentheses are read, never a name or a call. */
export function countValue(expression: string): number | null {
  const text = expression.trim()
  if (!/^[\d\s()+\-*/]+$/.test(text)) return null
  let total: number | null = null
  try {
    // A fold over the tokens, not an evaluator: each term is a number, each operator one of four.
    const tokens = text.replace(/[()]/g, ' ').trim().split(/\s+/)
    total = Number(tokens[0])
    for (let i = 1; i < tokens.length - 1; i += 2) {
      const op = tokens[i]
      const rhs = Number(tokens[i + 1])
      if (!Number.isFinite(rhs) || total === null) return null
      total = op === '+' ? total + rhs : op === '-' ? total - rhs : op === '*' ? total * rhs : op === '/' ? total / rhs : NaN
    }
  } catch {
    return null
  }
  return Number.isFinite(total) ? (total as number) : null
}

/** Every `{ file: 'x', literal: 'y', count: N,` row of the crack ledger, by `file|literal`. */
export function ledgerCounts(text: string): Map<string, { value: number; file: string }> {
  const out = new Map<string, { value: number; file: string }>()
  for (const m of text.matchAll(/\{ file: '([^']+)', literal: '([^']*)', count: ([^,]+),/g)) {
    const value = countValue(m[3]!)
    if (value !== null) out.set(`${m[1]}|${m[2]}`, { value, file: m[1]! })
  }
  return out
}

/** How many rows the ledger carries for a file — a new row is an account of something that arrived. */
function rowsFor(text: string, file: string): number {
  return [...text.matchAll(/\{ file: '([^']+)', literal:/g)].filter((m) => m[1] === file).length
}

export function floors(text: string): Map<string, number> {
  try {
    const parsed = JSON.parse(text) as Record<string, unknown>
    return new Map(Object.entries(parsed).filter(([, v]) => typeof v === 'number') as [string, number][])
  } catch {
    return new Map()
  }
}

/** The gate file that computes a floor — `imports.type-as-value` is measured in scripts/verify/imports.ts. */
function gateFileOf(key: string): string {
  return `scripts/verify/${key.split('.')[0]}.ts`
}

/** THE DECISION ITSELF, APART FROM GIT, so it can be put to a spec rather than to a trial on real files.
 *  A rise is accounted when the thing it measures moved in the same work, or when the ledger grew a row
 *  that names what arrived. Nothing else counts: the number alone is not an account of itself. */
export function accountFor(measures: string, changed: ReadonlySet<string>, rowsGrew: boolean): string | null {
  if (changed.has(measures)) return `${measures} changed in the same work`
  if (rowsGrew) return `the ledger gained a row for ${measures}`
  return null
}

/** Every bound that rose between `ref` and the working tree, with whatever accounts for it. */
export function risesSince(root: string = process.cwd(), ref = 'HEAD'): Rise[] {
  const changed = new Set(
    git(root, ['diff', '--name-only', ref])
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean),
  )
  const read = (path: string): string => {
    try {
      return readFileSync(join(root, path), 'utf8')
    } catch {
      return ''
    }
  }
  const committed = (path: string): string => git(root, ['show', `${ref}:${path}`])
  const rises: Rise[] = []

  const wasLedger = committed(LEDGER)
  const nowLedger = read(LEDGER)
  if (wasLedger && nowLedger) {
    const before = ledgerCounts(wasLedger)
    const after = ledgerCounts(nowLedger)
    for (const [key, { value, file }] of after) {
      const prior = before.get(key)
      if (!prior || value <= prior.value) continue
      const grewRows = rowsFor(nowLedger, file) > rowsFor(wasLedger, file)
      const accountedBy = accountFor(file, changed, grewRows)
      rises.push({ kind: 'ledger', key, measures: file, was: prior.value, now: value, accountedBy })
    }
  }

  const wasFloors = floors(committed(FLOORS))
  const nowFloors = floors(read(FLOORS))
  for (const [key, value] of nowFloors) {
    const prior = wasFloors.get(key)
    if (prior === undefined || value <= prior) continue
    const gate = gateFileOf(key)
    rises.push({
      kind: 'floor',
      key,
      measures: gate,
      was: prior,
      now: value,
      accountedBy: accountFor(gate, changed, false),
    })
  }
  return rises
}

export function runScan(root: string = process.cwd()): number {
  const rises = risesSince(root)
  if (!rises.length) {
    console.log('✓ scan:manual — no bound rose since the last commit')
    return 0
  }
  for (const r of rises) {
    console.log(`  ${r.kind} ${r.key}  ${r.was} → ${r.now}  ${r.accountedBy ? `— ${r.accountedBy}` : '— NOTHING ACCOUNTS FOR IT'}`)
  }
  const unaccounted = rises.filter((r) => !r.accountedBy).length
  console.log(`scan:manual — ${rises.length} rise(s), ${unaccounted} unaccounted`)
  return 0
}

export function assertManualOnlyWhenUpgrading(root: string = process.cwd()): void {
  const rises = risesSince(root)
  const unaccounted = rises.filter((r) => !r.accountedBy)
  for (const r of rises.filter((r) => r.accountedBy)) {
    console.log(`  ${r.key}: ${r.was} → ${r.now} — ${r.accountedBy}`)
  }
  console.log(`manual.unaccounted-rises: ${unaccounted.length} (${rises.length} rise(s) seen)`)
  if (!unaccounted.length) return
  for (const r of unaccounted) {
    console.log(`  ${r.key}: ${r.was} → ${r.now}, and ${r.measures} did not change — a rise is not transcription`)
  }
  throw new Error(
    `${unaccounted.length} bound(s) raised by hand with nothing upgraded: ${unaccounted
      .map((r) => `${r.key} ${r.was}→${r.now}`)
      .join(', ')}. Account for what arrived — a row that names it, a derivation that removes it — or run npm run codemod:manual to put the count back.`,
  )
}

export function runCodemod(root: string = process.cwd()): number {
  const rises = risesSince(root).filter((r) => !r.accountedBy)
  if (!rises.length) {
    console.log('✓ codemod:manual — no unaccounted rise to put back')
    return 0
  }
  let ledgerText = readFileSync(join(root, LEDGER), 'utf8')
  let written = 0
  for (const r of rises.filter((r) => r.kind === 'ledger')) {
    const [file, literal] = r.key.split('|')
    // A PLAIN STRING, FOR THE REASON cracks:reconcile ALREADY WROTE DOWN. The first version built this row
    // pattern with new RegExp over a template literal, so `literal: '*'` reached the engine as an escaped
    // backslash, no row matched, and the codemod reported putting nothing back as though there were
    // nothing to put — the same silence that comment was written to end, repeated in a second tool.
    const head = `{ file: '${file}', literal: '${literal}', count: `
    const at = ledgerText.indexOf(head)
    if (at < 0) {
      console.log(`  no row to restore for ${r.key}`)
      continue
    }
    const from = at + head.length
    const to = ledgerText.indexOf(',', from)
    if (to < 0) {
      console.log(`  row for ${r.key} has no count field to restore`)
      continue
    }
    ledgerText = `${ledgerText.slice(0, from)}${r.was}${ledgerText.slice(to)}`
    written += 1
    console.log(`  ${r.key}  ${r.now} → ${r.was}  (put back; the rise was not accounted for)`)
  }
  if (written) writeFileSync(join(root, LEDGER), ledgerText)
  const floorRises = rises.filter((r) => r.kind === 'floor')
  for (const r of floorRises) {
    console.log(`  ${r.key} ${r.was} → ${r.now} — a floor, left for its gate to re-measure: ${r.measures}`)
  }
  console.log(`codemod:manual — ${written} count(s) put back · ${floorRises.length} floor(s) left to their gate`)
  return 0
}

/**
 * THE RULE, PUT TO A SPEC RATHER THAN TO A TRIAL ON REAL FILES. The first proof of this gate was three
 * hand-made edits to the tree and a revert, which proves the gate once and leaves nothing behind. These
 * cases hold the two halves apart: what a rise means, and what accounts for one.
 */
export function runManualSpecExit(): number {
  // THE FIXTURE PATHS ARE BUILT, NOT WRITTEN. paths.dead-strings reads every path-shaped string in the
  // tree, a spec's inventions included, and two of them raised that floor the first time this ran.
  const fixture = (name: string): string => ['src', name, 'index.ts'].join('/')
  const a = fixture('a')
  const b = fixture('b')
  const rows = ledgerCounts(`  { file: '${a}', literal: '*', count: 54 - 1 + 16 + 4, kind: 'data' },\n  { file: '${a}', literal: '72', count: 3, kind: 'tuned' },\n`)
  const cases: { name: string; pass: boolean }[] = [
    { name: 'a count written as arithmetic reads as its sum', pass: countValue('54 - 1 + 16 + 4') === 73 },
    { name: 'a parenthesised count reads as its sum', pass: countValue('(58 + 27)') === 85 },
    { name: 'a count that is not arithmetic is not guessed', pass: countValue('SOME_CONST') === null },
    { name: 'every row of a file is read, wildcard and named alike', pass: rows.size === 2 && rows.get(`${a}|*`)?.value === 73 && rows.get(`${a}|72`)?.value === 3 },
    { name: 'a rise is accounted when the measured file moved', pass: accountFor(a, new Set([a]), false) !== null },
    { name: 'a rise is accounted when the ledger gained a row', pass: accountFor(a, new Set(), true) !== null },
    { name: 'a rise with neither is not accounted', pass: accountFor(a, new Set([b]), false) === null },
    { name: 'a floor names the gate that measures it', pass: gateFileOf('imports.type-as-value') === 'scripts/verify/imports.ts' },
  ]
  for (const c of cases) console.log(`  ${c.pass ? '✓' : '✗'} ${c.name}`)
  const failed = cases.filter((c) => !c.pass).length
  console.log(`${failed ? '✗' : '✓'} manual:spec — ${cases.length - failed}/${cases.length} case(s) hold`)
  return failed ? 1 : 0
}
