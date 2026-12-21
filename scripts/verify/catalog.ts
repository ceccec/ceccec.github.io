/**
 * THE PRODUCT CATALOGUE, EXACTLY AS LEAN HOLDS IT.
 *
 * qpu serves everything its kernel accepts as one sealed answer: textbook { theorems: true }. A product is a theorem
 * (kernel theorems with their module, statement and Lean doc; textbook theorems with their Lean text and `says`); a
 * variant is a textbook example. This generator reads that answer over the public MCP (no repo-local
 * reimplementation — the catalogue is qpu's and is reused across repos via MCP) and writes it to
 * .vitepress/data/catalog.json verbatim, beside qpu's own seal: the answer's address and its SHA-256 over the
 * key-sorted canonical form. The seal is recomputed here, so a copy that no longer matches is refused.
 *
 * Nothing here is authored: `npm run catalog` regenerates the file from qpu. qpu's content is CC-BY-NC-ND
 * (© Tsvetan Rouschev): the answer is kept verbatim with its licence, never adapted.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { sha256Sync } from '../../src/0/index.ts'
import { decided } from './status.ts'
import { PRODUCT_CATALOG, productSentence } from '../../src/pair/formal/proofs/index.ts'

export const CATALOG_FILE = PRODUCT_CATALOG
export const QPU_MCP = 'https://qpu.uuidna.com/mcp'
export const CATALOG_CALL = { name: 'textbook', arguments: { theorems: true } } as const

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
export interface Catalog {
  readonly address: string
  readonly sha256: string
  readonly recompute: typeof CATALOG_CALL
  readonly license: unknown
  readonly answer: CatalogAnswer
}

/** Stable, key-sorted JSON — qpu's `canonicalText`, the one form its seal is taken over. */
export function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`
  if (value && typeof value === 'object') {
    const keys = Object.keys(value as Record<string, unknown>).sort()
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonical((value as Record<string, unknown>)[k])}`).join(',')}}`
  }
  return JSON.stringify(value ?? null)
}

/** The answer's content address as qpu seals it: SHA-256 of its canonical form. */
export function catalogDigest(answer: unknown): string {
  return sha256Sync(canonical(answer))
}

/** Every way the pinned file departs from the served answer or from its own seal. Empty means whole and pinned. */
export function catalogFindings(catalog: Catalog): string[] {
  const f: string[] = []
  const answer = catalog?.answer
  if (!answer || !Array.isArray(answer.theorems) || !Array.isArray(answer.textbook)) return [`${CATALOG_FILE}: no theorems/textbook arrays — the file is not the served answer`]
  if (answer.theorems.length === 0) f.push(`${CATALOG_FILE}: zero kernel theorems — an empty catalogue has no products`)
  answer.theorems.forEach((p, i) => { if (!p.key || !p.module) f.push(`theorem ${i} (${p.key ?? '?'}): missing key or module`) })
  answer.textbook.forEach((p, i) => { if (!p.key || !p.says) f.push(`textbook ${i} (${p.key ?? '?'}): missing key or says`) })
  if (!catalog.address) f.push(`${CATALOG_FILE}: no address — the seal names no block`)
  if (!catalog.license) f.push(`${CATALOG_FILE}: no licence — qpu's content travels with its _meta.license`)
  const digest = catalogDigest(answer)
  if (catalog.sha256 !== digest) f.push(`${CATALOG_FILE}: sealed ${catalog.sha256} but the content digests to ${digest} — the file is not the answer qpu sealed`)
  return f
}

/** verify:catalog — the pinned catalogue is whole and is exactly the answer qpu sealed. */
export function assertCatalogPinned(root: string = process.cwd()): void {
  const file = join(root, CATALOG_FILE)
  const catalog = existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as Catalog) : ({} as Catalog)
  const findings = existsSync(file) ? catalogFindings(catalog) : [`${CATALOG_FILE}: absent — run npm run catalog`]
  if (catalog.answer) console.log(`  ${catalog.answer.theorems.length} kernel + ${catalog.answer.textbook.length} textbook products in ${CATALOG_FILE}, sealed ${catalog.sha256?.slice(0, 12)}… at ${catalog.address}`)
  console.log(decided('catalog.pinned-and-whole', findings.length, {
    law: 'THE CATALOGUE IS QPU\'S: .vitepress/data/catalog.json is exactly the answer textbook { theorems: true } served — every product named with its module, every textbook product with its says, and the canonical SHA-256 equal to qpu\'s seal',
    evidence: () => findings,
  }))
}

/** npm run catalog — read the whole answer from qpu and write it, sealed, verbatim. Refuses an answer whose seal does not recompute. */
export async function writeCatalog(root: string = process.cwd()): Promise<void> {
  const res = await fetch(QPU_MCP, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: CATALOG_CALL }),
  })
  const text = await res.text()
  const line = text.split('\n').map((l) => l.replace(/^data:\s?/, '')).filter((l) => l.trim().startsWith('{')).pop()
  if (!line) throw new Error('catalog: no JSON-RPC payload in response')
  const msg = JSON.parse(line) as { error?: { message: string }; result?: { structuredContent?: CatalogAnswer; content?: { text: string }[]; _meta?: { license?: unknown; proof?: { answer?: { address?: string; sha256?: string } } } } }
  if (msg.error) throw new Error(`catalog: ${msg.error.message}`)
  const r = msg.result ?? {}
  const answer = r.structuredContent ?? (JSON.parse(r.content?.[0]?.text ?? 'null') as CatalogAnswer)
  const seal = r._meta?.proof?.answer ?? {}
  const catalog: Catalog = { address: String(seal.address ?? ''), sha256: String(seal.sha256 ?? ''), recompute: CATALOG_CALL, license: r._meta?.license ?? null, answer }
  const findings = catalogFindings(catalog)
  if (findings.length) throw new Error(`catalog: refused — ${findings.join('; ')}`)
  mkdirSync(join(root, '.vitepress/data'), { recursive: true })
  writeFileSync(join(root, CATALOG_FILE), JSON.stringify(catalog) + '\n')
  console.log(`catalog: ${answer.theorems.length} kernel + ${answer.textbook.length} textbook products → ${CATALOG_FILE}, sealed ${catalog.sha256.slice(0, 12)}… at ${catalog.address}`)
}

/** catalog:spec — the pure core under test (fixtures in qpu's served shape). Not a gate; run by hand. */
export function runCatalogSpecExit(_root: string = process.cwd(), _argv: readonly string[] = []): number {
  let fails = 0
  const check = (name: string, got: unknown, want: unknown) => {
    const g = JSON.stringify(got), w = JSON.stringify(want)
    if (g !== w) { fails++; console.log(`  FAIL ${name}: got ${g} want ${w}`) } else console.log(`  PASS ${name}`)
  }
  const answer: CatalogAnswer = {
    whole: true,
    theorems: [{ key: 'A.a', module: 'Qpu.A', handle: 'h', hex: 'x', statement: '1 = 1', axioms: [], doc: 'one is one' }],
    textbook: [{ key: 'textbook_a', lean: 'theorem textbook_a : 1 = 1 := by decide', says: 'one equals one', examples: [] }],
  }
  const whole: Catalog = { address: 'u', sha256: catalogDigest(answer), recompute: CATALOG_CALL, license: { spdx: 'CC-BY-NC-ND-4.0' }, answer }

  check('a whole, sealed catalogue has no findings', catalogFindings(whole), [])
  check('the digest ignores key order', catalogDigest({ b: 1, a: [2] }), catalogDigest({ a: [2], b: 1 }))
  check('the canonical form is key-sorted', canonical({ b: 1, a: { d: 2, c: 3 } }), '{"a":{"c":3,"d":2},"b":1}')
  check('a wrong seal is caught', catalogFindings({ ...whole, sha256: 'deadbeef' }).some((f) => f.includes('sealed deadbeef')), true)
  check('an empty catalogue is refused', catalogFindings({ ...whole, answer: { ...answer, theorems: [] }, sha256: catalogDigest({ ...answer, theorems: [] }) }).length > 0, true)
  const unsaid = { ...answer, textbook: [{ ...answer.textbook[0], says: '' }] }
  check('a textbook product without says is caught', catalogFindings({ ...whole, answer: unsaid, sha256: catalogDigest(unsaid) }).some((f) => f.includes('says')), true)
  check('a catalogue without its licence is caught', catalogFindings({ ...whole, license: null }).some((f) => f.includes('licence')), true)

  // the reader, over the pinned file itself
  const pinned = JSON.parse(readFileSync(join(_root, CATALOG_FILE), 'utf8')) as Catalog
  const book = pinned.answer.textbook[0], kernel = pinned.answer.theorems.find((k) => k.doc && !pinned.answer.textbook.some((b) => b.key === k.key))
  check('a textbook product reads its says verbatim', productSentence(book.key, _root), { key: book.key, source: 'textbook', module: productSentence(book.key, _root).module, text: book.says })
  check('a kernel product reads its Lean doc', kernel ? productSentence(kernel.key, _root) : null, kernel ? { key: kernel.key, source: 'kernel', module: kernel.module, text: kernel.doc } : null)
  check('a key the catalogue does not hold is absent, never empty', productSentence('no_such_product', _root), { key: 'no_such_product', source: 'absent', module: null, text: null })
  check('no catalogue is absent, never empty', productSentence(book.key, '/nonexistent'), { key: book.key, source: 'absent', module: null, text: null })

  console.log(fails === 0 ? '  ALL PASS' : `  ${fails} FAIL`)
  return fails
}
