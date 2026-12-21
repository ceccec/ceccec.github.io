/**
 * WHAT IS NEXT IS A MEASUREMENT, NOT A CHOICE.
 *
 * Every open lead in this repository already computes. 32 of 68 ratchets sit above zero, each gate reports
 * its own evidence, release-live reads the two permanent records and emits leads from what they disagree
 * about, and the censuses name their own gaps. What did not exist is the UNION: each number lives in its own
 * gate's log, reachable only by running that gate, so "what next" was decided by whoever was looking —
 * which is the one decision that should never be a judgement in a corpus that ratchets everything else.
 *
 * This is that union, and nothing here is new information. It reads the recorded floors, groups them by the
 * family each belongs to, and prints the gate that measures each one and the command that lists its
 * evidence. The families ARE the root causes: a family is a defect shape, and its total is how much of that
 * shape is left. Ordering is by size within family and by family total between them — a measured order, not
 * a priority someone assigned.
 *
 * WHAT IT DOES NOT DO, SAID HERE RATHER THAN DISCOVERED LATER. It does not know which leads BLOCK others.
 * That relation is real — adding two curated identities raised build.entry-closure-kilobytes, so the corpus
 * cannot grow until the registry leaves the eager chunk — but it is only ever discovered by trying, and no
 * declaration of it would be derived. So this prints the surface and the sizes; it does not pretend to know
 * the order in which the surface must fall.
 */

import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { readRatchetLedger } from '../../src/pair/formal/proofs/index.ts'

export type Lead = { readonly family: string; readonly ratchet: string; readonly open: number; readonly gate: string; readonly kind: 'floor' | 'ceiling' }

/** Which gate measures a ratchet, derived from package.json rather than listed here: a gate is the script
 * whose own source names the ratchet. A ratchet no script names is itself the finding. */
export function gateFor(ratchet: string, root: string = process.cwd()): string {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { scripts?: Record<string, string> }
  for (const [name, body] of Object.entries(pkg.scripts ?? {})) {
    if (!name.startsWith('verify:')) continue
    const file = /scripts\/verify\/[\w-]+\.ts/u.exec(body)?.[0]
    if (!file || !existsSync(join(root, file))) continue
    if (readFileSync(join(root, file), 'utf8').includes(`'${ratchet}'`)) return name
  }
  return '(no gate names it)'
}

/** A CEILING IS NOT A TARGET, AND RANKING BY SIZE PUT ONE AT THE TOP.
 *
 * Found by running this surface end to end on 2026-09-27: next_leads reported scope.boundaries (2598) as the
 * largest open lead, and verify:scope says of that very number "a CEILING, not a target" — a cap against growth,
 * not work to drive down. Ranking by size alone presented a guard as the biggest opportunity, which is the one
 * way a lead list can actively mislead: every number in it only falls, so nothing distinguished the two.
 *
 * The distinction is not declared here. The gate that measures a ratchet says it in its own output, so this
 * reads the gate's source near the ratchet name. A hand-kept list of which floors are really ceilings would be
 * a second declaration of one fact, and this session removed two of those already. */
const CEILING_SAID = /CEILING, not a target|a CEILING\b/iu
export function ratchetKind(ratchet: string, gate: string, root: string = process.cwd()): 'floor' | 'ceiling' {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { scripts?: Record<string, string> }
  const file = /scripts\/verify\/[\w-]+\.ts/u.exec(pkg.scripts?.[gate] ?? '')?.[0]
  if (!file || !existsSync(join(root, file))) return 'floor'
  const text = readFileSync(join(root, file), 'utf8')
  const at = text.indexOf(`'${ratchet}'`)
  if (at < 0) return 'floor'
  return CEILING_SAID.test(text.slice(Math.max(0, at - 600), at + 600)) ? 'ceiling' : 'floor'
}

/** EVERY LEAD FOLDED INTO A HEX PRODUCT. A lead is sealed by qpu's seal door as one text — its fields in the
 * key-sorted canonical form the seal is taken over — and named by the hex address the door gave it; the RFC 6962
 * Merkle root over all of them is the one address of the whole ledger, so any floor that moves moves the root.
 * `npm run catalog` asks the door and pins the answer here (scripts/verify/catalog.ts, gated by verify:catalog);
 * nothing below computes an address, it only reads the ones qpu sealed. */
export const LEADS_FILE = '.vitepress/data/leads.json'
/** A lead's sealed text: its five fields, keys in sorted order — catalog.ts's canonical() of the same record. */
export const leadText = (l: Lead): string => JSON.stringify({ family: l.family, gate: l.gate, kind: l.kind, open: l.open, ratchet: l.ratchet })
/** EVERY LEAD RUN AS A QPU PROGRAM. qpu's leads door routes each ratchet lead (its sealed text, as a client idea
 * under the ceccec namespace) to one program: the door call that answers it and the example or theorem that chose
 * it. `npm run catalog` asks the door and pins the answer (scripts/verify/catalog.ts, gated by verify:catalog). */
export const LEAD_PROGRAMS_FILE = '.vitepress/data/lead-programs.json'
export const LEAD_NAMESPACE = 'ceccec'
type Call = { readonly name: string; readonly arguments: Record<string, unknown> }
/** A product combination: one product (its theorem) under one variant — the pair a product is billed and licensed as. */
export interface Combination { readonly product: string; readonly variant: string }
/** The program a lead runs as, and where it came from: a product combination first (the product's own door), else
 *  the program qpu's leads door routed, else open (qpu holds no program for it yet), else unrouted (not pinned). */
export interface LeadProgram {
  readonly from: 'combination' | 'routed' | 'open' | 'unrouted'
  readonly combinations: readonly Combination[]
  readonly call: Call | null
  readonly by: string | null
}
/** EVERY PRODUCT A LEAD AS WELL: the challenges and Clay relations pinned beside the catalogue, each with the
 *  combinations it is billed under and its own door — read from the pins, never written here. */
export interface ProductLead { readonly family: 'challenge' | 'clay'; readonly key: string; readonly combinations: readonly Combination[]; readonly door: Call }
export function productLeads(root: string = process.cwd()): ProductLead[] {
  const read = (f: string) => { const file = join(root, f); return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).answer : null }
  const ch = read('.vitepress/data/challenges.json') as { challenges?: { id: string; theorem: string; door: { tool: string; arguments: Record<string, unknown> } }[] } | null
  const cl = read('.vitepress/data/clay.json') as { relations?: { name: string; variants: Combination[] }[] } | null
  return [
    ...(ch?.challenges ?? []).map((c) => ({ family: 'challenge' as const, key: c.id, combinations: [{ product: c.theorem, variant: c.id }], door: { name: c.door.tool, arguments: c.door.arguments } })),
    // a relation's door is the register's: clay { } recomputes every relation, this one with them
    ...(cl?.relations ?? []).map((r) => ({ family: 'clay' as const, key: r.name, combinations: r.variants, door: { name: 'clay', arguments: {} } })),
  ]
}
/** The theorem a routed program stands on: the call's own theorem argument, else the one its `by` names. */
const routedTheorem = (call: Call | null, by: string | null): string | null =>
  (typeof call?.arguments?.theorem === 'string' ? call.arguments.theorem : null)
  ?? (call?.arguments?.evaluate as { theorem?: string } | undefined)?.theorem
  ?? /^theorem ([^\s:]+)/.exec(by ?? '')?.[1] ?? null
/** THE ONE LEAD BOOK. Every lead — the ratchets in the ledger and the products beside the catalogue — with its hex
 *  address (ratchets, from the seal pin) and its program, resolved product combinations first: a product runs as its
 *  own door; a ratchet whose routed theorem is a product runs as that product's door; the rest run as routed. */
export function leadBook(root: string = process.cwd()) {
  const read = (f: string) => { const file = join(root, f); return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null }
  const seal = read(LEADS_FILE) as { recompute?: { arguments?: { texts?: string[] } }; answer?: { items?: { address?: string }[]; root?: { address?: string } } } | null
  const texts = seal?.recompute?.arguments?.texts ?? [], items = seal?.answer?.items ?? []
  const addressOf = new Map(texts.map((t, i) => [t, items[i]?.address ?? null] as const))
  const routes = (read(LEAD_PROGRAMS_FILE) as { answer?: { rows?: { statement: string; status: string; by?: string; call?: Call }[] } } | null)?.answer?.rows ?? []
  const routeOf = new Map(routes.map((r) => [r.statement, r] as const))
  const products = productLeads(root).map((p) => ({ ...p, program: { from: 'combination' as const, combinations: p.combinations, call: p.door, by: null } satisfies LeadProgram }))
  const byTheorem = new Map<string, (typeof products)[number]>()
  for (const p of products) for (const c of p.combinations) if (!byTheorem.has(c.product)) byTheorem.set(c.product, p)
  const programOf = (l: Lead): LeadProgram => {
    const r = routeOf.get(leadText(l))
    if (!r) return { from: 'unrouted', combinations: [], call: null, by: null }
    const theorem = routedTheorem(r.call ?? null, r.by ?? null), product = theorem ? byTheorem.get(theorem) : undefined
    if (product) return { from: 'combination', combinations: product.combinations.filter((c) => c.product === theorem), call: product.door, by: r.by ?? null }
    return r.call ? { from: 'routed', combinations: [], call: r.call, by: r.by ?? null } : { from: 'open', combinations: [], call: null, by: r.by ?? null }
  }
  const ratchets = openLeads(root).map((l) => ({ ...l, address: addressOf.get(leadText(l)) ?? null, program: programOf(l) }))
  return { root: seal?.answer?.root?.address ?? null, ratchets, products }
}
/** A program as one line: where it came from, its door and arguments (named only by key when they run long). */
export const programLine = (p: LeadProgram): string => {
  if (!p.call) return p.from
  const args = JSON.stringify(p.call.arguments)
  const combo = p.combinations.length ? ` · ${p.combinations.map((c) => `${c.product}/${c.variant}`).join(', ')}` : ''
  return `${p.from}: ${p.call.name} ${args.length <= 80 ? args : `{ ${Object.keys(p.call.arguments).join(', ')} }`}${combo}`
}

export function openLeads(root: string = process.cwd()): Lead[] {
  // ONE READER FOR THE LEDGER (src/pair/enforcement/ops). This parsed the file itself, unguarded: an absent
  // ledger threw where {} is the honest answer, and a damaged one arrived as a bare SyntaxError with no
  // instruction. The guard was written down once, in status.ts, and lost twice by copying the line.
  const status = readRatchetLedger(root)
  return Object.entries(status)
    .filter(([, open]) => typeof open === 'number' && open > 0)
    .map(([ratchet, open]) => {
      const gate = gateFor(ratchet, root)
      return { ratchet, open, family: ratchet.split('.')[0] ?? ratchet, gate, kind: ratchetKind(ratchet, gate, root) }
    })
}

/** THE COMBINATION FIRST, THE NAME AFTER — FOR THE RANK AS WELL AS THE RUN. The book resolves each lead's program
 *  product combinations first; the rank grouped by the ratchet's name prefix, which put movie first at 1001 while no
 *  single run covers it (verify:power 530, verify:movie 471), and filed theorems.without-algebraic-statement and
 *  ratchets.mute under families whose gates never measure them. A lead is placed first in its cell: the gate that
 *  measures it and whether that gate calls it a floor or a cap. One run of the gate answers every lead in its cell
 *  (qpu's leads door: a gate answers the leads that pass through it), so the cell is the unit of work and the rank.
 *  The family stays as a label inside the cell.
 *
 *  ONE RANKING, THREE RENDERINGS. The report, the JSON and the one-line next each grouped and sorted on their own,
 *  the one-liner read openLeads instead of the book and broke ties differently from the report it claimed to follow.
 *  All three read rankedLeads(). */
export interface LeadCell<L extends Lead = Lead> { readonly gate: string; readonly kind: 'floor' | 'ceiling'; readonly open: number; readonly families: readonly string[]; readonly leads: readonly L[] }
export function leadCells<L extends Lead>(leads: readonly L[]): LeadCell<L>[] {
  const cells = new Map<string, L[]>()
  for (const lead of leads) {
    const key = `${lead.gate}\u0000${lead.kind}`
    cells.set(key, [...(cells.get(key) ?? []), lead])
  }
  return [...cells.values()]
    .map((own) => {
      const sorted = [...own].sort((a, b) => b.open - a.open || a.ratchet.localeCompare(b.ratchet))
      return { gate: own[0]!.gate, kind: own[0]!.kind, open: own.reduce((sum, l) => sum + l.open, 0), families: [...new Set(sorted.map((l) => l.family))], leads: sorted }
    })
    .sort((a, b) => b.open - a.open || a.gate.localeCompare(b.gate))
}
export function rankedLeads(root: string = process.cwd()) {
  const book = leadBook(root)
  const cells = leadCells(book.ratchets)
  return { book, floors: cells.filter((c) => c.kind === 'floor'), ceilings: cells.filter((c) => c.kind === 'ceiling') }
}
const ratchetsIn = (cells: readonly LeadCell[]) => cells.reduce((n, c) => n + c.leads.length, 0)
const unitsIn = (cells: readonly LeadCell[]) => cells.reduce((sum, c) => sum + c.open, 0)

/** runNextJsonExit — the same ranking, as one line of JSON, for a caller that is not a person (next_leads). */
export function runNextJsonExit(root: string = process.cwd()): number {
  const { book, floors, ceilings } = rankedLeads(root), leads = book.ratchets
  process.stdout.write(`${JSON.stringify({
    ok: true,
    ratchetsOpen: leads.length,
    floorsOpen: ratchetsIn(floors),
    ceilings: ceilings.flatMap((c) => c.leads.map((l) => ({ ratchet: l.ratchet, open: l.open, gate: l.gate, address: l.address, program: l.program, note: 'its own gate calls this a cap, not a target' }))),
    sealedRoot: book.root,
    unsealed: leads.filter((l) => l.address === null).length,
    unrouted: leads.filter((l) => l.program.from === 'unrouted').length,
    products: book.products.map((p) => ({ family: p.family, key: p.key, program: p.program })),
    unitsAreNotComparable: 'the total sums kilobytes, counts, densities and draw calls — cell totals compare, the sum does not',
    cells: floors.length,
    unitsOfWork: unitsIn(floors),
    evidenceHint: 'run_gate {name: <gate>, evidence: true} — or VERIFY_EVIDENCE=1 npm run <gate>',
    externalRecordsNotRead: 'npm run verify:release-live',
    blockingOrderNotKnown: 'sizes are measured; which lead blocks another is only found by trying',
    byGate: floors,
  })}\n`)
  return 0
}

/** runNextLeadExit — THE ONE NEXT LEAD, printed by `npm run land` on a green land: the largest open floor of the largest
 *  cell, in the order runNextExit prints, with the gate whose one run answers its whole cell and the lead's program. */
export function runNextLeadExit(root: string = process.cwd()): number {
  const top = rankedLeads(root).floors[0]
  if (!top) { console.log('next: no open floor — every ratchet in the ledger is at zero'); return 0 }
  const lead = top.leads[0]!
  console.log(`next: ${lead.ratchet} — ${lead.open} open (${top.open} in all through ${top.gate}, ${top.leads.length} ratchet(s)) · ${programLine(lead.program)} · evidence: VERIFY_EVIDENCE=1 npm run ${top.gate}`)
  return 0
}

export function runNextExit(root: string = process.cwd()): number {
  const { book, floors, ceilings } = rankedLeads(root), leads = book.ratchets
  console.log(`  ${ratchetsIn(floors)} open floor(s) in ${floors.length} gate cell(s) · ${unitsIn(floors)} units`)
  console.log('  the total sums UNLIKE units — kilobytes, counts, densities, draw calls; cell totals compare, the sum does not')
  const unsealed = leads.filter((l) => l.address === null).length
  console.log(book.root
    ? `  folded: every lead a hex product sealed by qpu, the ledger's root ${book.root}${unsealed ? ` — ${unsealed} moved since the pin (npm run catalog seals them again)` : ''}`
    : `  folded: no lead sealed yet — npm run catalog seals each one into a hex product`)
  const count = (from: LeadProgram['from']) => [...leads, ...book.products].filter((l) => l.program.from === from).length
  console.log(`  run: product combinations first — ${count('combination')} run as a product's own door, ${count('routed')} as qpu's leads door routed, ${count('open')} open${count('unrouted') ? `, ${count('unrouted')} unrouted (npm run catalog)` : ''}`)
  for (const c of ceilings) for (const l of c.leads) console.log(`  CEILING, not a target: ${l.ratchet} (${l.open}) via ${l.gate} — its own gate says so`)
  console.log(`  every number below is a floor that may only fall; one run of the gate answers its whole cell\n`)
  for (const cell of floors) {
    console.log(`  ${cell.gate} — ${cell.open}`)
    for (const lead of cell.leads) {
      console.log(`    ${String(lead.open).padStart(7)}  ${lead.ratchet.padEnd(42)} ${lead.address ?? 'unsealed'}`)
      console.log(`             ${programLine(lead.program)}`)
    }
  }
  if (book.products.length) {
    console.log(`\n  products — ${book.products.length} leads as well, each its own combination and door`)
    for (const p of book.products) console.log(`    ${p.family.padEnd(9)} ${p.key.padEnd(38)} ${programLine(p.program)}`)
  }
  console.log(`\n  evidence for any one of them: run_gate {name: <gate>, evidence: true} — or VERIFY_EVIDENCE=1 npm run <gate>`)
  console.log(`  the external records, which this does not read: npm run verify:release-live`)
  return 0
}
