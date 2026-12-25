/**
 * clay-ledger — the Clay register as a double-entry ledger, from PSG's own sealed answer.
 *
 * WHY, AND WHY NOT BY HAND. The audit of what this work claims about the Clay Millennium problems must not be
 * phrased by an agent: an audit a model writes is a model's opinion, and the owner's rule is that it carries PSG's
 * certificate or it is nothing. So this file renders — it does not decide and it does not phrase. Every row comes
 * from the answer of the PSG connector's clay door with { lean: true }, which recomputes the register in exact
 * integer arithmetic and returns, per relation: the statement, whether it holds, the Lean theorem that discharges
 * it, the UUID of that statement as its receipt, the UUID of the integer as its address, and the SHA-256 that binds
 * them. The answer as a whole carries one receipt and one SHA-256, and that pair is the certificate printed under
 * the table.
 *
 * THE FORM IS DOUBLE ENTRY, because that is what an audit of claims is. On the left, the debit: what is claimed —
 * a relation, its case, its statement. On the right, the credit: what discharges it — the theorem, its receipt. A
 * row is verified when the register says it holds AND the answer says it is sealed; anything else is unverified,
 * which is the only other status this tree allows. The ledger balances when every debit has its credit; an unbacked
 * claim shows as an open debit rather than as prose, and that is the whole point of writing it this way.
 *
 * It asserts nothing about the open conjectures. What it shows is what the register covers, relation by relation,
 * with the address at which anyone can recompute each one.
 */
import { readFileSync } from 'node:fs'

type Side = { readonly expression: string; readonly value: number }
type Theorem = { readonly theorem: string; readonly case: string; readonly proof: string }
type Relation = {
  readonly name: string
  readonly statement: string
  readonly sides: readonly Side[]
  readonly holds: boolean
  readonly bits: number
  readonly case: string
  readonly product: string
  readonly variant: string
  readonly theorems: readonly Theorem[]
  readonly receipt: string
  readonly integer: number
  readonly address: string
  readonly sealed: boolean
  readonly sha256: string
}
type Answer = {
  readonly phase: string
  readonly via: string
  readonly total: number
  readonly holding: number
  readonly verified: number
  readonly named: number
  readonly maxBits: number
  readonly receipt: string
  readonly sha256: string
  readonly relations: readonly Relation[]
  readonly says: string
}

/** A row of the ledger: the claim on the left, what discharges it on the right. */
export type Entry = {
  readonly no: number
  readonly debit: string
  readonly debitCase: string
  readonly credit: string
  readonly creditReceipt: string
  readonly bits: number
  readonly integer: number
  readonly status: 'verified' | 'unverified'
}

/** Every relation of the answer as one entry; the status is the register's own holds and sealed, nothing else. */
export function entries(answer: Answer): readonly Entry[] {
  return answer.relations.map((r, i) => ({
    no: i + 1,
    debit: r.statement,
    debitCase: `${r.name} · ${r.case}`,
    credit: r.theorems[0]?.theorem ?? '',
    creditReceipt: r.receipt,
    bits: r.bits,
    integer: r.integer,
    status: r.holds && r.sealed ? 'verified' : 'unverified',
  }))
}

const pad = (s: string, n: number): string => (s.length > n ? `${s.slice(0, n - 1)}…` : s.padEnd(n))

export function runClayLedger(root: string = process.cwd()): number {
  const from = process.argv.find((a) => a.startsWith('--from='))?.slice('--from='.length)
  if (from === undefined) {
    process.stdout.write('  clay-ledger: pass --from=<the PSG clay { lean: true } answer, as JSON>\n')
    return 2
  }
  const answer = JSON.parse(readFileSync(from, 'utf8')) as Answer
  if (typeof answer.receipt !== 'string' || typeof answer.sha256 !== 'string') {
    process.stdout.write('  clay-ledger: the answer carries no receipt and no sha256 — unsealed, so it is not a ledger\n')
    return 1
  }
  const rows = entries(answer)
  const credited = rows.filter((e) => e.status === 'verified')
  const open = rows.filter((e) => e.status === 'unverified')
  const out: string[] = []
  out.push('')
  out.push('  CLAY REGISTER — DOUBLE-ENTRY LEDGER')
  out.push(`  source: the PSG connector's clay door, phase ${answer.phase}, via ${answer.via} · read ${new Date().toISOString()}`)
  out.push('')
  out.push(`  ${pad('Nº', 4)}${pad('DEBIT — what is claimed', 46)}${pad('', 2)}${pad('CREDIT — what discharges it', 40)}${pad('BITS', 6)}${pad('STATUS', 11)}`)
  out.push(`  ${'─'.repeat(4)}${'─'.repeat(46)}${'  '}${'─'.repeat(40)}${'─'.repeat(6)}${'─'.repeat(11)}`)
  for (const e of rows) {
    out.push(
      `  ${pad(String(e.no), 4)}${pad(e.debitCase, 46)}${pad('', 2)}${pad(e.credit, 40)}${pad(String(e.bits), 6)}${pad(e.status, 11)}`,
    )
    out.push(`  ${pad('', 4)}${pad(e.debit, 46)}${pad('', 2)}${pad(e.creditReceipt, 40)}${pad(`= ${e.integer}`, 6)}${pad('', 11)}`)
  }
  out.push(`  ${'─'.repeat(4)}${'─'.repeat(46)}${'  '}${'─'.repeat(40)}${'─'.repeat(6)}${'─'.repeat(11)}`)
  out.push(`  ${pad('', 4)}${pad(`DEBITS ${rows.length}`, 46)}${pad('', 2)}${pad(`CREDITS ${credited.length}`, 40)}${pad(`≤${answer.maxBits}`, 6)}${pad(open.length === 0 ? 'BALANCED' : `OPEN ${open.length}`, 11)}`)
  out.push('')
  out.push(`  certificate · receipt ${answer.receipt}`)
  out.push(`  certificate · sha256  ${answer.sha256}`)
  out.push(`  the door's own count  total ${answer.total} · holding ${answer.holding} · verified ${answer.verified} · named ${answer.named}`)
  out.push('')
  for (const e of open) out.push(`  OPEN DEBIT  ${e.debitCase} — ${e.debit}`)
  // THE STANDARD IS NAMED BY THE DOOR, NOT BY THIS FILE. textbook { quality: true } answers with the standard, the
  // clauses it audits under, how many names it proves and how many it removes from the Lean theorem category under
  // clause 8.7, and the address of that verdict. Given that answer, the ledger carries it; without it, the ledger
  // says only what the register says and claims no standard at all.
  const qualityFrom = process.argv.find((a2) => a2.startsWith('--quality='))?.slice('--quality='.length)
  if (qualityFrom !== undefined) {
    const q = JSON.parse(readFileSync(qualityFrom, 'utf8')) as {
      standard: string
      strict: boolean
      clauses: { clause: string; title: string }[]
      provedCount: number
      removedCount: number
      holds: boolean
      address: string
      traced: boolean
      says: string
      requirement?: { clause: string; name: string; cross: string; category: string }
    }
    out.push('')
    out.push(`  ${q.standard}${q.strict ? ', strict' : ''} — the door's own audit of the names`)
    for (const c of q.clauses) out.push(`  ${pad(`clause ${c.clause}`, 20)}${c.title}`)
    out.push(`  ${pad('proved', 20)}${q.provedCount}`)
    // REMOVED FROM A CATEGORY IS NOT REMOVED FROM THE KERNEL, and the difference is the whole meaning of the count.
    // Clause 8.7 decides what is FILED under a scientific name; a theorem it leaves unfiled stays accepted, stays in
    // its module, stays citable. Measured on one of them, Advantage.fold_unfold: accepted true, module
    // Qpu.General.Advantage, axioms [propext], deposited 10.5281/zenodo.22700098. So the count is printed with the
    // door's own requirement beside it, verbatim, because "removed" read alone says something the door does not say.
    out.push(`  ${pad('unfiled', 20)}${q.removedCount} name(s) carry no scientific name the textbook states`)
    if (q.requirement !== undefined) out.push(`  ${pad('clause 8.7 reads', 20)}${q.requirement.category}`)
    out.push(`  ${pad('', 20)}an unfiled theorem stays accepted by the kernel; the category is a filing, not a sieve`)
    out.push(`  ${pad('holds', 20)}${q.holds} · traced ${q.traced}`)
    out.push(`  ${pad('address', 20)}${q.address}`)
    out.push(`  ${pad('says', 20)}${q.says}`)
  }
  out.push('')
  process.stdout.write(`${out.join('\n')}\n`)
  return open.length === 0 ? 0 : 1
}
