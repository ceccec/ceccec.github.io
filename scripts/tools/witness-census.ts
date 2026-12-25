/**
 * witness-census — every theorem of the registry is accounted for BEFORE anything decides which ones stay.
 *
 * THE LAW THIS ENFORCES, in the owner's words: witness everything before witnesses decide what stays and what not.
 *
 * WHAT WAS MEASURED, AND WHY IT NEEDED FIXING. The tree derives 272 witnesses into .vitepress/data/proof-witnesses.json,
 * and witnessGaps names why a theorem has none — but it walks templatedTheorems(root) only, and its answer lives in
 * memory for the length of one gate. So a registry theorem that is neither witnessed nor templated appears in no file
 * at all: it is not refused, not recorded, not counted. Nothing had dropped it on purpose; nothing had kept it either.
 * A census that exists only while a gate runs is not a census.
 *
 * WHAT THIS WRITES. One row for every row of THEOREM_ATOM_SEED — the whole registry, in registry order — carrying the
 * theorem, what proves it, its home, and its state: `witnessed` when the derived file holds a picture for it, else the
 * gap state witnessGaps gives it (no-fold, needs-input, threw, verdict-does-not-hold, no-numbers, shared-with), else
 * `uncensused`, which means the tree had no account of it at all. The rows go to
 * scripts/verify/receipts/witness-census.jsonl, so the account outlives the run that took it.
 *
 * WHAT IT REFUSES. `uncensused` above zero, and nothing else. A gap is not a refusal here: a theorem whose proof
 * returns no numbers is accounted for, and the ratchet in witnesses.ts is what presses that count down. This gate
 * presses on something different and prior — that no name is missing from the account in the first place. It decides
 * nothing about which witnesses are good, because deciding that is exactly what must come second.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { THEOREM_ATOM_SEED } from '../../src/4/6/index.ts'
import { witnessGaps } from '../verify/witnesses.ts'
import { everyRatchet, ratchet } from '../verify/status.ts'

const WITNESSES = '.vitepress/data/proof-witnesses.json'
const CENSUS = join('scripts', 'verify', 'receipts', 'witness-census.jsonl')

export type CensusRow = {
  readonly theorem: string
  readonly provedBy: string
  readonly home: string
  readonly state: string
  readonly sharedWith: readonly string[]
}

/** The whole registry, each row with the account the tree can give of it. */
export async function censusOf(root: string = process.cwd()): Promise<readonly CensusRow[]> {
  const path = join(root, WITNESSES)
  const held = existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as Record<string, unknown>) : {}
  const gaps = new Map((await witnessGaps(root)).map((g) => [g.theorem, g]))
  return THEOREM_ATOM_SEED.map((row): CensusRow => {
    const gap = gaps.get(row.theorem)
    const state =
      held[row.theorem] !== undefined ? 'witnessed' : gap !== undefined ? String(gap.state) : 'uncensused'
    return {
      theorem: row.theorem,
      provedBy: String((row as { provedBy?: unknown }).provedBy ?? ''),
      home: String((row as { home?: unknown }).home ?? ''),
      state,
      sharedWith: gap?.sharedWith ?? [],
    }
  })
}

const tally = (rows: readonly CensusRow[]): Map<string, number> => {
  const by = new Map<string, number>()
  for (const r of rows) by.set(r.state, (by.get(r.state) ?? 0) + 1)
  return by
}

/** Write the census and print it; refuse only when a name has no account at all. */
export async function runWitnessCensus(root: string = process.cwd()): Promise<number> {
  const rows = await censusOf(root)
  const dir = join(root, 'scripts', 'verify', 'receipts')
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
  writeFileSync(join(root, CENSUS), '')
  for (const r of rows) appendFileSync(join(root, CENSUS), `${JSON.stringify(r)}\n`)
  const by = tally(rows)
  process.stdout.write(`\n  WITNESS CENSUS — ${rows.length} registry theorem(s), every one accounted for\n\n`)
  for (const [state, n] of [...by].sort((a, b) => b[1] - a[1])) {
    process.stdout.write(`  ${state.padEnd(24)}${String(n).padStart(5)}\n`)
  }
  const none = by.get('uncensused') ?? 0
  process.stdout.write(`\n  ${none === 0 ? '✓' : '✗'} uncensused ${none} — a name with no account in this tree\n`)
  for (const r of rows.filter((x) => x.state === 'uncensused').slice(0, 12)) {
    process.stdout.write(`    ${r.theorem.slice(0, 70)}\n`)
  }
  return none === 0 ? 0 : 1
}

/**
 * THE GATE, AS A RATCHET AND NOT A LOCK. The first census measured 67 registry names with no account of any kind, out
 * of 764 — among them Tsirelson bound, Pauli algebra closure, Deutsch–Jozsa, bit-flip code, Minkowski signature,
 * Catalan heptagon, Steiner S(2,3,7), exactly 5 Platonic solids. A gate that refused outright on a count of 67 would
 * have refused every commit in this tree, the commit carrying its own fix included, which is a lock and not a law.
 *
 * So the count is a floor that only falls, this tree's own idiom for a debt being paid: a name may never be lost
 * again, because a new one pushes the count above the recorded floor and the gate refuses that commit with every name
 * listed; and the 67 standing today are named, counted and visible rather than silently absent. The floor is seeded
 * deliberately — status.ts refuses to seed itself, because whatever a tree happens to contain would otherwise become
 * its law. When the count reaches zero the floor is zero, and from then on the gate does refuse outright.
 */
export async function runWitnessCensusCheck(root: string = process.cwd()): Promise<number> {
  const rows = await censusOf(root)
  const none = rows.filter((r) => r.state === 'uncensused')
  everyRatchet(() => {
    console.log(
      ratchet('witnesses.registry-names-with-no-account', none.length, {
        root,
        evidence: () => none.map((r) => `${r.theorem} ← ${r.provedBy === '' ? 'no provedBy' : r.provedBy} (${r.home})`),
        law:
          'every theorem the registry names must have an account in this tree before anything decides which witnesses ' +
          'stay: either a derived picture of its own run, or a named gap saying why it has none. A name in neither is ' +
          'not refused and not recorded — it is absent, and absence is what this floor forbids from growing.',
      }),
    )
  })
  process.stdout.write(
    `  ${none.length === 0 ? '✓' : '·'} witness-census: ${rows.length - none.length}/${rows.length} accounted for, ${none.length} without an account\n`,
  )
  return 0
}
