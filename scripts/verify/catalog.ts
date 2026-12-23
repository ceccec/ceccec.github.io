/**
 * QPU'S SEALED ANSWERS, PINNED ONCE AND REUSED.
 *
 * qpu serves its products as sealed answers: textbook { theorems: true } (everything its kernel accepts: kernel
 * theorems with module, statement and Lean doc; textbook theorems with Lean text and `says`), google { challenges:
 * true } (the 14 Google Quantum AI challenges, each a kernel-accepted theorem with its own address, SHA-256 and the
 * metered `sale` it is billed under), clay { } (the Clay relations register) and seal { texts } over the repo's own open
 * leads, which folds every lead into a hex product: one address per lead and the Merkle root over all of them, and
 * leads { client } over the same leads, asked by each ratchet's name alone, which answers each with qpu's program
 * for it, served, routed by shared words or open — kept beside the stronger programs (a product's own door, the gate
 * that measures the lead) so a weak route stays visible as qpu's lead
 * (scripts/verify/next.ts reads both back). This generator reads each answer
 * over the public MCP (no repo-local reimplementation — the answers are qpu's and are reused across repos via MCP)
 * and writes it verbatim beside qpu's own seal: the answer's address and its SHA-256 over the key-sorted canonical
 * form. The seal is recomputed here, so a copy that no longer matches is refused; the repo reads the pinned copy
 * instead of asking again.
 *
 * Nothing here is authored and nothing is dropped: `npm run catalog` regenerates every file from qpu, and a pinned
 * answer whose list is shorter than the total it states is refused. qpu's content is CC-BY-NC-ND (© Tsvetan
 * Rouschev): each answer is kept verbatim with its licence, never adapted.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { sha256Sync } from '../../src/0/index.ts'
import { decided } from './status.ts'
import { PRODUCT_CATALOG, productSentence } from '../../src/pair/formal/proofs/index.ts'
import { LEADS_FILE, LEAD_PROGRAMS_FILE, LEAD_NAMESPACE, leadIdea, leadText, openLeads } from './next.ts'

export const QPU_MCP = 'https://qpu.uuidna.com/mcp'

export interface KernelProduct {
  readonly key: string
  readonly module: string
  readonly handle: string
  readonly hex: string
  readonly statement: string
  readonly axioms: readonly string[]
  readonly doc?: string
}
export interface TextbookProduct {
  readonly key: string
  readonly lean: string
  readonly says: string
  readonly examples: readonly unknown[]
}
export interface CatalogAnswer {
  readonly theorems: readonly KernelProduct[]
  readonly textbook: readonly TextbookProduct[]
  readonly [field: string]: unknown
}
export interface ChallengesAnswer {
  readonly total: number
  readonly solved?: number
  readonly holding?: number
  readonly allHold?: boolean
  readonly challenges: readonly { readonly id: string; readonly theorem: string; readonly kernelAccepted: boolean; readonly holds: boolean; readonly address: string; readonly sha256: string }[]
  readonly sale: { readonly sku: string; readonly product: string; readonly variant: string }
  readonly [field: string]: unknown
}
export interface ClayAnswer {
  readonly total: number
  readonly relations: readonly { readonly name: string; readonly statement: string; readonly holds: boolean }[]
  readonly [field: string]: unknown
}
/** qpu's Clay register at the thousand-bit bound (clay { thousand: true }): every family formula with how many
 *  examples it has below 2 ^ 1000, its first examples, its last one with that value's reflection at the bound, and
 *  the numbers more than one formula reaches. The 1000-bit edge is the register's outer wall: it is pinned whole or
 *  not at all. */
export interface ThousandAnswer {
  readonly bound: string
  readonly says: string
  readonly families: readonly string[]
  readonly formulas: readonly {
    readonly name: string
    readonly family: string
    readonly examples: string
    readonly first: readonly { readonly size: string; readonly value: string }[]
    readonly last: { readonly size: string; readonly value: string; readonly reflection: string }
  }[]
  readonly shared: readonly { readonly number: string; readonly meaning: readonly { readonly family: string; readonly name: string; readonly size: string }[] }[]
  readonly [field: string]: unknown
}
/** qpu's seal door over many texts (seal { texts, brief }): one address per text in the order given, and the RFC
 *  6962 Merkle root over them with its own address. The texts travel in the pin's recompute call. */
export interface LeadsAnswer {
  readonly count: number
  readonly items: readonly { readonly bytes: number; readonly sha256: string; readonly address: string }[]
  readonly root: { readonly rfc: number; readonly sha256: string; readonly address: string }
  readonly [field: string]: unknown
}
/** qpu's leads door over the client's ideas: one row per lead, the program it routes the lead to (the door call
 *  that answers it), the example or theorem that chose it, and the kernel theorems it stands on. */
export interface LeadProgramsAnswer {
  readonly total: number
  readonly rows: readonly { readonly id: string; readonly statement: string; readonly status: string; readonly by?: string; readonly call?: { readonly name: string; readonly arguments: Record<string, unknown> }; readonly theorems?: readonly string[] }[]
  readonly [field: string]: unknown
}
export interface Pinned<A = unknown> {
  readonly address: string
  readonly sha256: string
  readonly recompute: { readonly name: string; readonly arguments: Record<string, unknown> }
  readonly license: unknown
  readonly answer: A
}
/** Back-compat name for the textbook pin, which productSentence reads. */
export type Catalog = Pinned<CatalogAnswer>

/** One pinned answer: where it lives, the call that serves it, and what its shape owes beyond the seal. */
export interface PinnedSource {
  readonly file: string
  readonly call: { readonly name: string; readonly arguments: Record<string, unknown> }
  /** The call built from the tree, where what is sealed is the repo's own (the leads), not a fixed question. */
  readonly callFor?: (root: string) => { readonly name: string; readonly arguments: Record<string, unknown> }
  readonly shape: (answer: never, pinned: Pinned) => string[]
}

const textbookShape = (answer: CatalogAnswer): string[] => {
  if (!Array.isArray(answer?.theorems) || !Array.isArray(answer?.textbook)) return ['no theorems/textbook arrays — not the served answer']
  const f: string[] = []
  if (answer.theorems.length === 0) f.push('zero kernel theorems — an empty catalogue has no products')
  answer.theorems.forEach((p, i) => { if (!p.key || !p.module) f.push(`theorem ${i} (${p.key ?? '?'}): missing key or module`) })
  answer.textbook.forEach((p, i) => { if (!p.key || !p.says) f.push(`textbook ${i} (${p.key ?? '?'}): missing key or says`) })
  return f
}
const challengesShape = (answer: ChallengesAnswer): string[] => {
  if (!Array.isArray(answer?.challenges)) return ['no challenges array — not the served answer']
  const f: string[] = []
  if (answer.challenges.length !== answer.total) f.push(`${answer.challenges.length} challenges pinned of ${answer.total} stated — one was dropped`)
  answer.challenges.forEach((c, i) => {
    if (!c.id || !c.theorem || !c.address || !c.sha256) f.push(`challenge ${i} (${c.id ?? '?'}): missing id, theorem, address or sha256 — it cannot be licensed or billed on its own`)
  })
  // THE VERDICT IS PINNED AS IT IS SERVED. qpu may answer that a challenge no longer holds, and that answer is kept;
  // what is refused is a pin that states a verdict its own list does not bear, because next.ts bills every pinned
  // challenge as a product lead on the strength of the stated one
  const holding = answer.challenges.filter((c) => c.holds).length
  const accepted = answer.challenges.filter((c) => c.kernelAccepted).length
  if (typeof answer.holding === 'number' && answer.holding !== holding) f.push(`${String(answer.holding)} challenges stated as holding, ${holding} of ${answer.challenges.length} hold`)
  if (typeof answer.solved === 'number' && answer.solved !== accepted) f.push(`${String(answer.solved)} challenges stated as solved, ${accepted} of ${answer.challenges.length} are kernel-accepted`)
  if (typeof answer.allHold === 'boolean' && answer.allHold !== (holding === answer.challenges.length)) f.push(`allHold is ${String(answer.allHold)} while ${holding} of ${answer.challenges.length} hold`)
  if (!answer.sale?.sku) f.push('no sale record with a sku — the challenges carry no billable line')
  return f
}
const clayShape = (answer: ClayAnswer): string[] => {
  if (!Array.isArray(answer?.relations)) return ['no relations array — not the served answer']
  const f: string[] = []
  if (answer.relations.length !== answer.total) f.push(`${answer.relations.length} relations pinned of ${answer.total} stated — one was dropped`)
  answer.relations.forEach((r, i) => { if (!r.name || !r.statement) f.push(`relation ${i} (${r.name ?? '?'}): missing name or statement`) })
  return f
}

/** digitsOf(s) → the decimal digits as an integer, or null when the field is not digits (qpu sends every number past
 *  2 ^ 53 as digits, so a pinned value is read as an integer, never as a float). */
const digitsOf = (s: unknown): bigint | null => (typeof s === 'string' && /^\d+$/.test(s) ? BigInt(s) : null)

const thousandShape = (answer: ThousandAnswer): string[] => {
  if (!Array.isArray(answer?.formulas) || !Array.isArray(answer?.shared) || !Array.isArray(answer?.families)) return ['no formulas/shared/families arrays — not the served answer']
  const f: string[] = []
  // the answer states its own totals; a pinned list shorter than what it says has dropped a formula, a family or a
  // shared number, and the register is no longer the one qpu sealed
  const stated = /(\d+) family formulas in (\d+) families/.exec(answer.says ?? '')
  const sharedStated = /(\d+) numbers are reached by more than one formula/.exec(answer.says ?? '')
  if (!stated) f.push('the answer states no formula and family totals — nothing says what whole is')
  else {
    if (answer.formulas.length !== Number(stated[1])) f.push(`${answer.formulas.length} formulas pinned of ${stated[1]} stated — one was dropped`)
    if (answer.families.length !== Number(stated[2])) f.push(`${answer.families.length} families pinned of ${stated[2]} stated — one was dropped`)
  }
  if (!sharedStated) f.push('the answer states no total of shared numbers')
  else if (answer.shared.length !== Number(sharedStated[1])) f.push(`${answer.shared.length} shared numbers pinned of ${sharedStated[1]} stated — one was dropped`)
  // THE THOUSAND-BIT BOUND, KEPT: every example is below 2 ^ 1000 and the widest reaches it, so neither the wall nor
  // the formulas that stand at it can be pinned away
  const exponent = /^2 \^ (\d+)$/.exec(String(answer.bound ?? ''))
  if (!exponent) { f.push(`bound ${JSON.stringify(answer.bound ?? null)} is not of the form 2 ^ n — the register has no outer wall`); return f }
  const bits = Number(exponent[1])
  const bound = 2n ** BigInt(bits)
  const reached = new Set<string>()
  answer.formulas.forEach((x, i) => {
    const at = `formula ${i} (${x.name ?? '?'})`
    if (!x.name || !x.family) { f.push(`${at}: missing name or family`); return }
    reached.add(x.family)
    const examples = digitsOf(x.examples)
    if (examples === null || examples === 0n) f.push(`${at}: ${String(x.examples)} examples below the bound — a formula with none is not in the register`)
    if (!Array.isArray(x.first) || x.first.length === 0) f.push(`${at}: no first examples`)
    const value = digitsOf(x.last?.value)
    if (value === null) { f.push(`${at}: its last value is not digits`); return }
    if (value >= bound) f.push(`${at}: its last value needs ${value.toString(2).length} bits, at or past the ${String(bits)}-bit bound`)
    if (digitsOf(x.last?.reflection) === null) f.push(`${at}: its last value carries no reflection at the bound`)
  })
  if (!answer.formulas.some((x) => (digitsOf(x.last?.value) ?? 0n).toString(2).length === bits)) f.push(`no formula reaches ${String(bits)} bits — the bound itself was dropped`)
  for (const family of answer.families) if (!reached.has(family)) f.push(`family ${family} is named but no formula reaches it`)
  for (const family of reached) if (!answer.families.includes(family)) f.push(`family ${family} has a formula but is not named`)
  answer.shared.forEach((s, i) => {
    if (digitsOf(s.number) === null) f.push(`shared ${i}: its number is not digits`)
    if (!Array.isArray(s.meaning) || s.meaning.length < 2) f.push(`shared ${i} (${String(s.number)}): ${s.meaning?.length ?? 0} meaning(s) — a shared number is reached by more than one formula`)
  })
  return f
}

const leadsShape = (answer: LeadsAnswer, pinned: Pinned): string[] => {
  if (!Array.isArray(answer?.items)) return ['no items array — not the seal door\'s answer']
  const texts = (pinned?.recompute?.arguments?.texts ?? []) as string[]
  const f: string[] = []
  if (texts.length === 0) f.push('no lead texts in the recompute call — nothing was sealed')
  if (answer.items.length !== texts.length || answer.count !== texts.length) f.push(`${answer.items.length} addresses (count ${answer.count}) for ${texts.length} leads — one was dropped`)
  answer.items.forEach((it, i) => {
    if (!it.address) f.push(`lead ${i}: no address — it is not a product`)
    if (texts[i] !== undefined && it.sha256 !== sha256Sync(texts[i]!)) f.push(`lead ${i}: sealed ${it.sha256} but its text digests to ${sha256Sync(texts[i]!)}`)
  })
  if (!answer.root?.address) f.push('no Merkle root address — the leads are not folded into one')
  return f
}

const programsShape = (answer: LeadProgramsAnswer, pinned: Pinned): string[] => {
  if (!Array.isArray(answer?.rows)) return ['no rows array — not the leads door\'s answer']
  const ideas = (((pinned?.recompute?.arguments?.client as { ideas?: { statement: string }[] } | undefined)?.ideas) ?? []).map((i) => i.statement)
  const f: string[] = []
  if (ideas.length === 0) f.push('no lead ideas in the recompute call — nothing was routed')
  if (answer.rows.length !== ideas.length || answer.total !== ideas.length) f.push(`${answer.rows.length} rows (total ${answer.total}) for ${ideas.length} leads — one was dropped`)
  const rowOf = new Map(answer.rows.map((r) => [r.statement, r] as const))
  ideas.forEach((text, i) => {
    const r = rowOf.get(text)
    if (!r) { f.push(`lead ${i}: no row for its text — it was not routed`); return }
    if (!r.id) f.push(`lead ${i}: no id — the door gave it no address`)
    // an open row is qpu's honest answer — a lead still owed, kept and shown; only a routed row without its call is broken
    if (!r.status) f.push(`lead ${i} (${r.id}): no status`)
    if (r.status === 'routed' && !r.call?.name) f.push(`lead ${i} (${r.id}): routed, but no program — no door call answers it`)
  })
  return f
}

export const PINNED: readonly PinnedSource[] = [
  { file: PRODUCT_CATALOG, call: { name: 'textbook', arguments: { theorems: true } }, shape: textbookShape as PinnedSource['shape'] },
  { file: '.vitepress/data/challenges.json', call: { name: 'google', arguments: { challenges: true } }, shape: challengesShape as PinnedSource['shape'] },
  { file: '.vitepress/data/clay.json', call: { name: 'clay', arguments: {} }, shape: clayShape as PinnedSource['shape'] },
  { file: '.vitepress/data/clay-thousand.json', call: { name: 'clay', arguments: { thousand: true } }, shape: thousandShape as PinnedSource['shape'] },
  {
    file: LEADS_FILE,
    call: { name: 'seal', arguments: { brief: true } },
    callFor: (root) => ({ name: 'seal', arguments: { texts: openLeads(root).map(leadText), brief: true } }),
    shape: leadsShape as PinnedSource['shape'],
  },
  {
    file: LEAD_PROGRAMS_FILE,
    call: { name: 'leads', arguments: { client: { namespace: LEAD_NAMESPACE } } },
    callFor: (root) => ({ name: 'leads', arguments: { client: { namespace: LEAD_NAMESPACE, ideas: openLeads(root).map((l) => ({ statement: leadIdea(l) })) } } }),
    shape: programsShape as PinnedSource['shape'],
  },
]
export const CATALOG_FILE = PRODUCT_CATALOG
export const CATALOG_CALL = PINNED[0]!.call

/** Stable, key-sorted JSON — qpu's `canonicalText`, the one form its seal is taken over. */
export function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`
  if (value && typeof value === 'object') {
    const keys = Object.keys(value as Record<string, unknown>).sort()
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonical((value as Record<string, unknown>)[k])}`).join(',')}}`
  }
  return JSON.stringify(value ?? null)
}

/** An answer's content address as qpu seals it: SHA-256 of its canonical form. */
export function catalogDigest(answer: unknown): string {
  return sha256Sync(canonical(answer))
}

/** Every way a pinned file departs from its served answer or from its own seal. Empty means whole and pinned. */
export function pinnedFindings(source: PinnedSource, pinned: Pinned): string[] {
  if (!pinned?.answer) return [`${source.file}: no answer`]
  const f = (source.shape as (a: unknown, p: Pinned) => string[])(pinned.answer, pinned).map((x) => `${source.file}: ${x}`)
  if (!pinned.address) f.push(`${source.file}: no address — the seal names no block`)
  if (!pinned.license) f.push(`${source.file}: no licence — qpu's content travels with its _meta.license`)
  const digest = catalogDigest(pinned.answer)
  if (pinned.sha256 !== digest) f.push(`${source.file}: sealed ${pinned.sha256} but the content digests to ${digest} — the file is not the answer qpu sealed`)
  return f
}
export function catalogFindings(catalog: Catalog): string[] {
  return pinnedFindings(PINNED[0]!, catalog as Pinned)
}

/** verify:catalog — every pinned answer is whole, nothing dropped, and exactly what qpu sealed. */
export function assertCatalogPinned(root: string = process.cwd()): void {
  const findings: string[] = []
  for (const source of PINNED) {
    const file = join(root, source.file)
    if (!existsSync(file)) { findings.push(`${source.file}: absent — run npm run catalog`); continue }
    const pinned = JSON.parse(readFileSync(file, 'utf8')) as Pinned
    findings.push(...pinnedFindings(source, pinned))
    const asked = (pinned.recompute?.arguments?.texts ?? (pinned.recompute?.arguments?.client as { ideas?: unknown[] } | undefined)?.ideas ?? []) as unknown[]
    console.log(`  ${source.file}: ${source.call.name} ${source.callFor ? `{ ${asked.length} leads }` : JSON.stringify(source.call.arguments)} sealed ${pinned.sha256?.slice(0, 12)}… at ${pinned.address}`)
  }
  console.log(decided('catalog.pinned-and-whole', findings.length, {
    law: 'QPU\'S ANSWERS ARE PINNED WHOLE: every file under PINNED is exactly the answer its call served — its canonical SHA-256 equal to qpu\'s seal, its licence kept, every product named, every challenge with its own theorem, address and sha256 and the sale it is billed under, and no list shorter than the total it states',
    evidence: () => findings,
  }))
}

/** One sealed answer over the MCP, refused unless its seal recomputes. */
async function fetchPinned(source: PinnedSource, root: string): Promise<Pinned> {
  const call = source.callFor ? source.callFor(root) : source.call
  const res = await fetch(QPU_MCP, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: call }),
  })
  const text = await res.text()
  const line = text.split('\n').map((l) => l.replace(/^data:\s?/, '')).filter((l) => l.trim().startsWith('{')).pop()
  if (!line) throw new Error(`${source.call.name}: no JSON-RPC payload in response`)
  const msg = JSON.parse(line) as { error?: { message: string }; result?: { structuredContent?: unknown; content?: { text: string }[]; _meta?: { license?: unknown; proof?: { answer?: { address?: string; sha256?: string } } } } }
  if (msg.error) throw new Error(`${source.call.name}: ${msg.error.message}`)
  const r = msg.result ?? {}
  const answer = r.structuredContent ?? JSON.parse(r.content?.[0]?.text ?? 'null')
  const seal = r._meta?.proof?.answer ?? {}
  const pinned: Pinned = { address: String(seal.address ?? ''), sha256: String(seal.sha256 ?? ''), recompute: call, license: r._meta?.license ?? null, answer }
  const findings = pinnedFindings(source, pinned)
  if (findings.length) throw new Error(`${source.call.name}: refused — ${findings.join('; ')}`)
  return pinned
}

/** npm run catalog — read every pinned answer from qpu and write it, sealed, verbatim. Naming a pin
 *  (`npm run catalog -- clay-thousand`) writes that one and leaves the others as qpu sealed them, so one answer can
 *  be added without re-asking for every other. The root is declared without a default because the runner hands
 *  (root, argv) only to an export that takes one (src/pair/cache/quantum runThinMount), and npm run catalog passes it. */
export async function writeCatalog(root: string, argv: readonly string[] = []): Promise<void> {
  mkdirSync(join(root, '.vitepress/data'), { recursive: true })
  const named = argv.filter((a) => !a.startsWith('-'))
  const asked = named.length === 0 ? PINNED : PINNED.filter((s) => named.some((n) => s.file.includes(n)))
  const unknown = named.filter((n) => !PINNED.some((s) => s.file.includes(n)))
  if (unknown.length) throw new Error(`catalog: no pinned answer is named by ${unknown.join(', ')} — the pins are ${PINNED.map((s) => s.file).join(', ')}`)
  for (const source of asked) {
    const pinned = await fetchPinned(source, root)
    writeFileSync(join(root, source.file), JSON.stringify(pinned) + '\n')
    console.log(`catalog: ${source.call.name} → ${source.file}, sealed ${pinned.sha256.slice(0, 12)}… at ${pinned.address}`)
  }
}

/** catalog:spec — the pure core under test (fixtures in qpu's served shapes). Not a gate; run by hand. */
export function runCatalogSpecExit(_root: string = process.cwd(), _argv: readonly string[] = []): number {
  let fails = 0
  const check = (name: string, got: unknown, want: unknown) => {
    const g = JSON.stringify(got), w = JSON.stringify(want)
    if (g !== w) { fails++; console.log(`  FAIL ${name}: got ${g} want ${w}`) } else console.log(`  PASS ${name}`)
  }
  const seal = <A,>(answer: A): Pinned<A> => ({ address: 'u', sha256: catalogDigest(answer), recompute: { name: 'x', arguments: {} }, license: { spdx: 'CC-BY-NC-ND-4.0' }, answer })
  const [textbook, challenges, clay, thousand, leadsSource, programsSource] = PINNED as [PinnedSource, PinnedSource, PinnedSource, PinnedSource, PinnedSource, PinnedSource]

  const answer: CatalogAnswer = {
    whole: true,
    theorems: [{ key: 'A.a', module: 'Qpu.A', handle: 'h', hex: 'x', statement: '1 = 1', axioms: [], doc: 'one is one' }],
    textbook: [{ key: 'textbook_a', lean: 'theorem textbook_a : 1 = 1 := by decide', says: 'one equals one', examples: [] }],
  }
  const whole = seal(answer)
  check('a whole, sealed catalogue has no findings', pinnedFindings(textbook, whole), [])
  check('the digest ignores key order', catalogDigest({ b: 1, a: [2] }), catalogDigest({ a: [2], b: 1 }))
  check('the canonical form is key-sorted', canonical({ b: 1, a: { d: 2, c: 3 } }), '{"a":{"c":3,"d":2},"b":1}')
  check('a wrong seal is caught', pinnedFindings(textbook, { ...whole, sha256: 'deadbeef' }).some((f) => f.includes('sealed deadbeef')), true)
  check('an empty catalogue is refused', pinnedFindings(textbook, seal({ ...answer, theorems: [] })).length > 0, true)
  check('a textbook product without says is caught', pinnedFindings(textbook, seal({ ...answer, textbook: [{ ...answer.textbook[0]!, says: '' }] })).some((f) => f.includes('says')), true)
  check('a catalogue without its licence is caught', pinnedFindings(textbook, { ...whole, license: null }).some((f) => f.includes('licence')), true)

  const challenge = { id: 'c1', theorem: 'textbook_c1', kernelAccepted: true, holds: true, address: 'a1', sha256: 's1' }
  const ch: ChallengesAnswer = { total: 2, challenges: [challenge, { ...challenge, id: 'c2', address: 'a2', sha256: 's2' }], sale: { sku: 'f537e7f8', product: 'qpu-delivered', variant: 'per-thousand-copies' } }
  check('whole challenges have no findings', pinnedFindings(challenges, seal(ch)), [])
  check('a dropped challenge is caught', pinnedFindings(challenges, seal({ ...ch, challenges: ch.challenges.slice(1) })).some((f) => f.includes('dropped')), true)
  check('a challenge without its own address cannot be billed alone', pinnedFindings(challenges, seal({ ...ch, challenges: [{ ...challenge, address: '' }, ch.challenges[1]!] })).some((f) => f.includes('billed')), true)
  check('challenges without a sale record are caught', pinnedFindings(challenges, seal({ ...ch, sale: { sku: '', product: '', variant: '' } })).some((f) => f.includes('billable')), true)
  const stated = { ...ch, solved: 2, holding: 2, allHold: true }
  check('a stated verdict its list bears has no findings', pinnedFindings(challenges, seal(stated)), [])
  check('a challenge that no longer holds is kept when the pin says so', pinnedFindings(challenges, seal({ ...stated, holding: 1, allHold: false, challenges: [{ ...challenge, holds: false }, ch.challenges[1]!] })), [])
  check('a pin claiming all hold while one does not is caught', pinnedFindings(challenges, seal({ ...stated, challenges: [{ ...challenge, holds: false }, ch.challenges[1]!] })).some((f) => f.includes('allHold is true')), true)
  check('a pin overstating how many are kernel-accepted is caught', pinnedFindings(challenges, seal({ ...stated, challenges: [{ ...challenge, kernelAccepted: false }, ch.challenges[1]!] })).some((f) => f.includes('stated as solved')), true)
  const cl: ClayAnswer = { total: 1, relations: [{ name: 'relation_8', statement: 'a = a', holds: true }] }
  check('a whole clay register has no findings', pinnedFindings(clay, seal(cl)), [])
  check('a dropped clay relation is caught', pinnedFindings(clay, seal({ ...cl, relations: [] })).some((f) => f.includes('dropped')), true)

  // the thousand-bit register: two formulas in two families, one standing at the bound, one number they both reach
  const atBound = (2n ** 1000n - 1n).toString()
  const wide = { name: 'chimera', family: 'Annealing', examples: '4', first: [{ size: '0', value: '0' }], last: { size: '3', value: atBound, reflection: '8' } }
  const narrow = { name: 'qftSwaps', family: 'Qft', examples: '2', first: [{ size: '0', value: '0' }], last: { size: '1', value: '512', reflection: '4' } }
  const th: ThousandAnswer = {
    bound: '2 ^ 1000',
    says: '2 family formulas in 2 families, each with its examples below 2 ^ 1000 counted by Lean; 1 numbers are reached by more than one formula.',
    families: ['Annealing', 'Qft'],
    formulas: [wide, narrow],
    shared: [{ number: '0', meaning: [{ family: 'Annealing', name: 'chimera', size: '0' }, { family: 'Qft', name: 'qftSwaps', size: '0' }] }],
  }
  check('a whole thousand-bit register has no findings', pinnedFindings(thousand, seal(th)), [])
  check('a dropped formula is caught', pinnedFindings(thousand, seal({ ...th, formulas: [wide] })).some((f) => f.includes('dropped')), true)
  check('a dropped shared number is caught', pinnedFindings(thousand, seal({ ...th, shared: [] })).some((f) => f.includes('shared numbers pinned')), true)
  check('an example at or past the bound is caught', pinnedFindings(thousand, seal({ ...th, formulas: [{ ...wide, last: { ...wide.last, value: (2n ** 1000n).toString() } }, narrow] })).some((f) => f.includes('past the 1000-bit bound')), true)
  check('dropping the formula that stands at the bound is caught', pinnedFindings(thousand, seal({ ...th, says: th.says.replace('2 family formulas in 2', '1 family formulas in 2'), formulas: [narrow] })).some((f) => f.includes('the bound itself was dropped')), true)
  check('a formula with no examples below the bound is caught', pinnedFindings(thousand, seal({ ...th, formulas: [{ ...wide, examples: '0' }, narrow] })).some((f) => f.includes('not in the register')), true)
  check('a last value with no reflection is caught', pinnedFindings(thousand, seal({ ...th, formulas: [{ ...wide, last: { size: '3', value: atBound, reflection: '' } }, narrow] })).some((f) => f.includes('no reflection')), true)
  check('a family no formula reaches is caught', pinnedFindings(thousand, seal({ ...th, families: ['Annealing', 'Qft', 'Grover'], says: th.says.replace('in 2 families', 'in 3 families') })).some((f) => f.includes('Grover is named')), true)
  check('a number only one formula reaches is not shared', pinnedFindings(thousand, seal({ ...th, shared: [{ number: '0', meaning: [{ family: 'Qft', name: 'qftSwaps', size: '0' }] }] })).some((f) => f.includes('more than one formula')), true)
  check('a register with no bound is refused', pinnedFindings(thousand, seal({ ...th, bound: '' })).some((f) => f.includes('no outer wall')), true)

  const lead = { ratchet: 'limits.weakest-bar', family: 'limits', open: 3, gate: 'verify:limits', kind: 'floor' as const }
  check('a lead\'s text is the canonical form of its record', leadText(lead), canonical(lead))
  const texts = [leadText(lead), leadText({ ...lead, ratchet: 'release.open-leads', family: 'release', open: 1, gate: 'verify:release-live' })]
  const la: LeadsAnswer = { count: 2, items: texts.map((t, i) => ({ bytes: t.length, sha256: sha256Sync(t), address: `a${i}` })), root: { rfc: 6962, sha256: 'r', address: 'root' } }
  const sealLeads = (answer: LeadsAnswer, ts: string[] = texts): Pinned<LeadsAnswer> => ({ ...seal(answer), recompute: { name: 'seal', arguments: { texts: ts, brief: true } } })
  check('every lead sealed into a hex product has no findings', pinnedFindings(leadsSource, sealLeads(la)), [])
  check('a dropped lead is caught', pinnedFindings(leadsSource, sealLeads({ ...la, count: 1, items: la.items.slice(1) })).some((f) => f.includes('dropped')), true)
  check('a lead whose text no longer digests to its seal is caught', pinnedFindings(leadsSource, sealLeads(la, [texts[0]!, texts[0]!])).some((f) => f.includes('digests to')), true)
  check('leads without a root are not folded', pinnedFindings(leadsSource, sealLeads({ ...la, root: { rfc: 6962, sha256: '', address: '' } })).some((f) => f.includes('root')), true)

  const ideas = texts.map((statement) => ({ statement }))
  const routed: LeadProgramsAnswer = { total: 2, rows: texts.map((t, i) => ({ id: `l${i}`, statement: t, status: 'routed', by: 'theorem T', call: { name: 'verify', arguments: { theorem: 'T' } }, theorems: ['T'] })) }
  const routeLeads = (answer: LeadProgramsAnswer, is = ideas): Pinned<LeadProgramsAnswer> => ({ ...seal(answer), recompute: { name: 'leads', arguments: { client: { namespace: LEAD_NAMESPACE, ideas: is } } } })
  check('every lead routed to a program has no findings', pinnedFindings(programsSource, routeLeads(routed)), [])
  check('a dropped program row is caught', pinnedFindings(programsSource, routeLeads({ total: 1, rows: routed.rows.slice(1) })).some((f) => f.includes('dropped')), true)
  check('a routed lead with no door call is caught', pinnedFindings(programsSource, routeLeads({ ...routed, rows: [{ ...routed.rows[0]!, call: undefined }, routed.rows[1]!] })).some((f) => f.includes('no program')), true)
  check('an open lead qpu cannot route yet is kept, not refused', pinnedFindings(programsSource, routeLeads({ ...routed, rows: [{ ...routed.rows[0]!, status: 'open', call: undefined }, routed.rows[1]!] })), [])
  check('a lead whose text was not routed is caught', pinnedFindings(programsSource, routeLeads(routed, [ideas[0]!, { statement: 'other' }])).some((f) => f.includes('not routed')), true)

  // the reader, over the pinned textbook file itself
  const pinned = JSON.parse(readFileSync(join(_root, CATALOG_FILE), 'utf8')) as Catalog
  const book = pinned.answer.textbook[0]!, kernel = pinned.answer.theorems.find((k) => k.doc && !pinned.answer.textbook.some((b) => b.key === k.key))
  check('a textbook product reads its says verbatim', productSentence(book.key, _root), { key: book.key, source: 'textbook', module: productSentence(book.key, _root).module, text: book.says })
  check('a kernel product reads its Lean doc', kernel ? productSentence(kernel.key, _root) : null, kernel ? { key: kernel.key, source: 'kernel', module: kernel.module, text: kernel.doc } : null)
  check('a key the catalogue does not hold is absent, never empty', productSentence('no_such_product', _root), { key: 'no_such_product', source: 'absent', module: null, text: null })
  check('no catalogue is absent, never empty', productSentence(book.key, '/nonexistent'), { key: book.key, source: 'absent', module: null, text: null })

  console.log(fails === 0 ? '  ALL PASS' : `  ${fails} FAIL`)
  return fails
}
