/**
 * THE QUBIT BOOKS, JUDGED — a balance is not a verdict, and this gate says what the balance cannot.
 *
 * scripts/tools/qubit-ledger.ts enters every register this tree builds twice: debit usage:qubits, credit
 * coins:register, so the two sides agree BY CONSTRUCTION and net is always zero. A gate that checked only the net
 * would pass on an empty ledger, which is exactly what the first run of that tool produced — 0 cases, balanced,
 * because git grep has no \b and the pattern matched nothing. So the figures this gate judges are the ones that can
 * disagree with the tree: how many registers are entered, how many have an amount, and how many stand OUTSIDE the
 * books with their width named.
 *
 * Measured 2026-12-26, with every amount read from the tree and the capacity read from psg.bg's public Movie door:
 * 83 cases, 68 priced at 114 qubits, 15 outside. The outside ones are not a debt and not a defect — a register built
 * from a parameter (qubits(n)) or from arithmetic (qubits(HEX_BITS), where HEX_BITS is 2 * 3) has its width at run
 * time, and a ledger that guessed it would be stating a number nobody computed. Four drafts of that tool each
 * produced a plausible wrong figure instead: a pattern that matched nothing, a bracket expression git could not
 * parse, a missing space, and worst of all one that read `= 2 * 3` as 2 and balanced at the wrong amount. The books
 * balanced in every one of them. That is the whole reason this gate counts what is outside rather than the net.
 *
 * THE RATCHET, NOT A FLOOR. 15 may fall and may not rise: a new register whose width cannot be read is a new thing
 * the books cannot price, and it has to be seen when it is added rather than found later in an audit.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { books, issuance, consumersOf, ledgerText, publishedSide, sealOf, PUBLISHED_FILE, PSG_MOVIE } from '../tools/qubit-ledger.ts'
import { decided, ratchet } from './status.ts'

export async function verifyQubitLedger(root: string = process.cwd()) {
  const entries = consumersOf(root)
  const published = await publishedSide(root)
  const b = books(entries, published, issuance(root))
  const text = ledgerText(b)
  const seal = sealOf(text)

  // THE PUBLISHED SIDE IS PINNED WHEN IT IS READ, so the gate judges the same figures when the network is not there.
  // A pin is written only from a fresh read; it is never invented, and with neither read nor pin the gate says so.
  if (published !== null && published.source === PSG_MOVIE) {
    const dir = join(root, '.vitepress', 'data')
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
    writeFileSync(join(root, PUBLISHED_FILE), `${JSON.stringify(published, null, 2)}\n`)
  }

  console.log(`  qubit ledger ${seal} — ${b.cases} register(s) built in src, unit ${b.standard.qubit}, entered per ${b.standard.doubleEntry}`)

  // WHAT CAN DISAGREE WITH THE TREE, judged first: an empty ledger balances, so the count is the measurement.
  console.log(`  ${decided('qubits.no-register-entered', b.cases === 0 ? 1 : 0, {
    evidence: () => (b.cases === 0 ? ['src builds registers and the books entered none — the finder is broken, not the tree'] : []),
    law: 'a ledger with no entry is a broken finder, not a tree that spends nothing',
  })}`)
  // THIS ROW HAS BEEN WRONG TWICE AND THE SECOND WRONG WAS QUIETER THAN THE FIRST.
  //
  // First it read `b.debitQubits === b.creditQubits` while the generator filled both columns from one variable:
  // equal by construction, a finding that could not happen. Then the credit side was reported unmeasured, which
  // was true and made the row fire — correctly, on the absence.
  //
  // The absence is now filled from the issuing door's own receipt, so the equality is available again and it is
  // STILL the wrong law, for a reason the first version hid: the two columns no longer count the same quantity.
  // The debit counts bits this tree draws; the credit counts capacity the register issues. They share a unit and
  // nothing else. psg.bg's columns are equal because both count the same registers, issued and accounted; a tree
  // that draws 114 from registers affording 10126 is not out of balance, it is underdrawn, and a gate that called
  // that a defect would be demanding a number be forced to match. So `qubits.books-out-of-balance` is RETIRED by
  // name here rather than quietly redefined, and the two statements a capacity ledger can actually make take its
  // place: every case carries the coin that issued it, and no case draws more than its register holds.
  console.log(`  ${decided('qubits.unaccounted-case', b.unaccounted.length, {
    evidence: () => b.unaccounted,
    law: 'ISO 22739:2024 — every entry names the coin it is issued against, or it is not an entry',
  })}`)
  console.log(`  ${decided('qubits.case-overdrawn', b.overdrawn.length, {
    evidence: () => b.overdrawn,
    law: `a register issues ${b.issuedPerRegister ?? '—'} and no case may draw more (coin ${b.issuingCoin ?? 'unrecorded'}, theorem ${b.issuingTheorem ?? '—'})`,
  })}`)
  console.log(`  ${decided('qubits.issuance-unpinned', b.issuedPerRegister === null ? 1 : 0, {
    evidence: () => (b.issuedPerRegister === null ? ['no issuance receipt is pinned, so the credit side has no source and is not counted'] : []),
    law: 'the credit side comes off the issuing door or it is not written',
  })}`)
  console.log(`  ${decided('qubits.capacity-unread', published === null ? 1 : 0, {
    evidence: () => (published === null ? [`neither ${PSG_MOVIE} nor the pin at ${PUBLISHED_FILE} states the capacity`] : []),
    law: 'nothing is valid unless it comes through psg.bg (owner, 2026-12-25) — and the gatekeeper must be readable',
  })}`)

  // THE RATCHET. Every row names the call site and the width verbatim, so a reader checks it without this gate.
  console.log(`  ${ratchet('qubits.outside-the-books', b.unpriced.length, {
    evidence: () => b.unpriced,
    law: 'a register whose width is decided at run time is named, never guessed — and no new one is added unseen',
  })}`)

  console.log(`  entered: debit usage:qubits ${b.debitQubits} drawn against credit coins:register ${b.creditQubits ?? 'unmeasured'} issued · net ${b.netQubits ?? 'unmeasured'} · ${b.registers} register(s) × ${b.issuedPerRegister ?? '—'} · ${b.priced}/${b.cases} priced · ${b.valuationCents ?? '—'} EUR minor (${b.standard.currency})`)
  console.log(`  published side, through the gatekeeper: ${published === null ? 'unread' : `${published.totalQubits} qubit(s), debit ${published.debitQubits} = credit ${published.creditQubits}, net ${published.netQubits}, backed by ${published.backedByTheorems.join(', ')}`}`)
  return { seal, text, cases: b.cases, priced: b.priced, outside: b.unpriced.length, debitQubits: b.debitQubits, published }
}
