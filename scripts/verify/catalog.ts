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
  readonly challenges: readonly { readonly id: string; readonly theorem: string; readonly kernelAccepted: boolean; readonly holds: boolean; readonly address: string; readonly sha256: string }[]
  readonly sale: { readonly sku: string; readonly product: string; readonly variant: string }
  readonly [field: string]: unknown
}
export interface ClayAnswer {
  readonly total: number
  readonly relations: readonly { readonly name: string; readonly statement: string; readonly holds: boolean }[]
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

/** npm run catalog — read every pinned answer from qpu and write it, sealed, verbatim. */
export async function writeCatalog(root: string = process.cwd()): Promise<void> {
  mkdirSync(join(root, '.vitepress/data'), { recursive: true })
  for (const source of PINNED) {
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
  const [textbook, challenges, clay, leadsSource, programsSource] = PINNED as [PinnedSource, PinnedSource, PinnedSource, PinnedSource, PinnedSource]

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
  const cl: ClayAnswer = { total: 1, relations: [{ name: 'relation_8', statement: 'a = a', holds: true }] }
  check('a whole clay register has no findings', pinnedFindings(clay, seal(cl)), [])
  check('a dropped clay relation is caught', pinnedFindings(clay, seal({ ...cl, relations: [] })).some((f) => f.includes('dropped')), true)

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
