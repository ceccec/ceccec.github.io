/**
 * THE TYPESCRIPT FAILOVER IS THE ONE LEAN PROVED.
 *
 * src/pair/lean/proofs/failover.lean states the rule — try the candidates in order, return the first accepted answer,
 * name every candidate refused before it, verdict true / false / null — proves five laws about it for every list, and
 * decides a table of concrete cases with the kernel. src/pair/enforcement/failover is the TypeScript that runs. This
 * gate closes the chain the way verify:sha-roots does for src/0: it reads the table out of the Lean file, runs every row
 * through the TypeScript, and refuses on any difference. A table nobody proved, or with no rows, decides nothing and is
 * refused as well.
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { decided } from './status.ts'
import { failoverVerdict, resolveAcross } from '../../src/pair/enforcement/failover/index.ts'

export interface FailoverCase {
  readonly candidates: readonly number[]
  readonly answers: readonly number[]
  readonly accepted: readonly number[]
  readonly chosen: number | null
  readonly refused: readonly number[]
  readonly verdict: boolean | null
  readonly text: string
}

export const FAILOVER_LEAN = 'src/pair/lean/proofs/failover.lean'
export const FAILOVER_TABLE_OPEN = 'def table : List Case := ['
export const FAILOVER_TABLE_PROOF = 'theorem the_shared_table_is_what_the_model_computes : table.all holds = true := by decide'

/** The rows of the shared table, read as the Lean file writes them. */
export function failoverTable(lean: string): FailoverCase[] {
  return [...failoverTableBody(lean).matchAll(FAILOVER_ROW)].map((m) => ({
    candidates: numbers(m[1]), answers: numbers(m[2]), accepted: numbers(m[3]),
    chosen: m[4] === 'none' ? null : Number(m[4].slice('some '.length)),
    refused: numbers(m[5]),
    verdict: m[6] === 'none' ? null : m[6] === 'some true',
    text: m[0],
  }))
}

const FAILOVER_ROW = /⟨\[([^\]]*)\], \[([^\]]*)\], \[([^\]]*)\], (none|some \d+), \[([^\]]*)\], (none|some true|some false)⟩/g
const numbers = (list: string): number[] => list.split(',').map((n) => n.trim()).filter((n) => n !== '').map(Number)

/** The text between the table's opening line and the `]` that closes it; empty when the file has no table. */
function failoverTableBody(lean: string): string {
  const at = lean.indexOf(FAILOVER_TABLE_OPEN)
  if (at < 0) return ''
  const from = at + FAILOVER_TABLE_OPEN.length
  const end = lean.indexOf('\n]', from)
  return lean.slice(from, end < 0 ? lean.length : end)
}

/** Every way the TypeScript, or the table itself, departs from what the kernel decided. */
export async function failoverFindings(lean: string): Promise<string[]> {
  const findings: string[] = []
  if (!lean.includes(FAILOVER_TABLE_OPEN)) findings.push(`${FAILOVER_LEAN}: "${FAILOVER_TABLE_OPEN}" not found — the table this gate compares has moved`)
  if (!lean.includes(FAILOVER_TABLE_PROOF)) findings.push(`${FAILOVER_LEAN}: "${FAILOVER_TABLE_PROOF}" not found — a table the kernel was not asked to decide proves nothing about the model`)
  const rows = failoverTable(lean)
  const written = failoverTableBody(lean).split('⟨').length - 1
  if (written !== rows.length) findings.push(`${FAILOVER_LEAN}: ${written} row(s) written, ${rows.length} read — a row this gate cannot read is a row nobody compared`)
  if (lean.includes(FAILOVER_TABLE_OPEN) && written === 0) findings.push(`${FAILOVER_LEAN}: the table has no rows — nothing compared decides nothing`)
  for (const row of rows) {
    const outcome = await resolveAcross(row.candidates, (c) => (row.answers.includes(c) ? c : null), (b) => row.accepted.includes(b))
    const got = { chosen: outcome.chosen?.candidate ?? null, refused: outcome.refused.map((r) => r.candidate), verdict: failoverVerdict(outcome) }
    const want = { chosen: row.chosen, refused: row.refused, verdict: row.verdict }
    if (JSON.stringify(got) !== JSON.stringify(want)) findings.push(`${row.text}: Lean decided ${JSON.stringify(want)}, the TypeScript answers ${JSON.stringify(got)}`)
  }
  return findings
}

export const FAILOVER_SOURCE = 'src/pair/enforcement/failover/index.ts'

/** Every place the failover source could switch certificate verification off. There is no flag for it, so any is a finding. */
export function failoverWeakenings(source: string): string[] {
  return FAILOVER_SWITCHES.flatMap((name) => source.split('\n').flatMap((line, i) => (line.includes(name) ? [`${FAILOVER_SOURCE}:${i + 1}: ${name} — certificate verification is what makes another address safe; there is no switch for it`] : [])))
}
const FAILOVER_SWITCHES = ['reject' + 'Unauthorized', 'NODE_TLS_REJECT_' + 'UNAUTHORIZED', 'checkServer' + 'Identity']

export async function assertFailoverIsTheLeanModel(root: string = process.cwd()): Promise<void> {
  const lean = readFileSync(join(root, FAILOVER_LEAN), 'utf8')
  const findings = [...await failoverFindings(lean), ...failoverWeakenings(readFileSync(join(root, FAILOVER_SOURCE), 'utf8'))]
  console.log(`  ${failoverTable(lean).length} row(s) of ${FAILOVER_LEAN} run through resolveAcross`)
  console.log(decided('failover.typescript-differs-from-lean', findings.length, {
    law: 'resolveAcross in src/pair/enforcement/failover is the model failover.lean proves sound, complete, first-wins, honest in refusal and three-valued — a row the TypeScript answers differently is a failover the theorems do not cover, and a switch that turns certificate verification off removes the acceptance they are stated over. THE WAY: fix the TypeScript to match the Lean model; a row is changed only together with its proof.',
    evidence: () => findings,
  }))
}

export async function runFailoverGateSpecExit(root: string = process.cwd(), _argv: readonly string[] = []): Promise<number> {
  const failures: string[] = []
  const check = (name: string, got: unknown, want: unknown) => {
    const g = JSON.stringify(got), w = JSON.stringify(want)
    if (g !== w) failures.push(`${name}: got ${g}, want ${w}`)
    console.log(`  ${g === w ? 'PASS' : 'FAIL'} ${name}`)
  }
  const guarded = async <T>(run: () => T | Promise<T>) => { try { return await run() } catch (e) { return { threw: (e as Error).message } } }
  const wrap = (rows: string) => `${FAILOVER_TABLE_OPEN}\n${rows}\n]\n\n${FAILOVER_TABLE_PROOF}\n`
  const strip = (cases: unknown) => (Array.isArray(cases) ? cases.map(({ text: _text, ...rest }) => rest) : cases)

  check('P1 a row with a returned candidate is read whole', strip(await guarded(() => failoverTable(wrap('  ⟨[1, 2, 3], [2, 3], [2, 3], some 2, [1], some true⟩')))),
    [{ candidates: [1, 2, 3], answers: [2, 3], accepted: [2, 3], chosen: 2, refused: [1], verdict: true }])
  check('P2 empty lists and none are read as empty and null', strip(await guarded(() => failoverTable(wrap('  ⟨[], [], [], none, [], none⟩,\n  ⟨[1], [], [], none, [1], some false⟩')))),
    [{ candidates: [], answers: [], accepted: [], chosen: null, refused: [], verdict: null }, { candidates: [1], answers: [], accepted: [], chosen: null, refused: [1], verdict: false }])
  check('P3 rows outside the table are not read', strip(await guarded(() => failoverTable(`⟨[9], [9], [9], some 9, [], some true⟩\n${wrap('  ⟨[1], [1], [1], some 1, [], some true⟩')}`))),
    [{ candidates: [1], answers: [1], accepted: [1], chosen: 1, refused: [], verdict: true }])
  check('D1 a table the TypeScript agrees with has no finding', await guarded(() => failoverFindings(wrap('  ⟨[1, 2, 3], [2, 3], [2, 3], some 2, [1], some true⟩'))), [])
  check('D2 a row naming the wrong candidate is one finding', await guarded(async () => (await failoverFindings(wrap('  ⟨[1, 2, 3], [2, 3], [2, 3], some 3, [1], some true⟩'))).length), 1)
  check('D3 a row with false where the model says null is one finding', await guarded(async () => (await failoverFindings(wrap('  ⟨[], [], [], none, [], some false⟩'))).length), 1)
  check('D4 a table with no rows decides nothing and is refused', await guarded(async () => (await failoverFindings(wrap(''))).length), 1)
  check('D5 a table the kernel was not asked to decide is refused', await guarded(async () => (await failoverFindings(`${FAILOVER_TABLE_OPEN}\n  ⟨[1], [1], [1], some 1, [], some true⟩\n]\n`)).length), 1)
  check('D7 a row the gate cannot read is refused, not skipped', await guarded(async () => (await failoverFindings(wrap('  ⟨[1], [1], [1], some 1, [], some true⟩,\n  ⟨[1], [1], [1], some 1, [], some maybe⟩'))).length), 1)
  check('D6 a file with no table is refused, not read as empty', await guarded(async () => (await failoverFindings('namespace Failover\nend Failover\n')).length >= 1), true)
  check('W1 switching certificate rejection off is a finding', await guarded(() => failoverWeakenings('https.request(u, { reject' + 'Unauthorized: false })').length), 1)
  check('W2 the environment switch is a finding', await guarded(() => failoverWeakenings("process.env.NODE_TLS_REJECT_" + "UNAUTHORIZED = '0'").length), 1)
  check('W3 replacing the name check is a finding', await guarded(() => failoverWeakenings('{ checkServer' + 'Identity: () => undefined }').length), 1)
  check('W4 a source that leaves verification alone has none', await guarded(() => failoverWeakenings('https.request(u, { method: "GET", timeout: 8000 })')), [])
  check('W5 the real failover source leaves verification alone', await guarded(() => failoverWeakenings(readFileSync(join(root, FAILOVER_SOURCE), 'utf8'))), [])
  const real = await guarded(async () => { const lean = readFileSync(join(root, FAILOVER_LEAN), 'utf8'); return { findings: await failoverFindings(lean), enoughRows: failoverTable(lean).length >= 11 } })
  check('R1 the real failover.lean table holds against the TypeScript', real, { findings: [], enoughRows: true })

  console.log(`failover gate spec — ${failures.length === 0 ? 'PASS' : 'FAIL'}: ${16 - failures.length}/16`)
  for (const f of failures) console.error(`  ${f}`)
  return failures.length === 0 ? 0 : 1
}
