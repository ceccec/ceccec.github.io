/**
 * THE MOVIE IS THE PRODUCT CATALOGUE, EXACTLY AS LEAN IS ORGANISED.
 *
 * qpu holds the one catalogue: each Lean-built product (lake's CATALOGUE, in Lean-module order) with its vector
 * variants, every variant's verdict from a sealed receipt. qpu serves it through the public MCP `catalog` tool —
 * a pure door: it fetches nothing, so it returns only what the tree holds (the Lean catalogue and the receipts),
 * never the NIST files. This generator reads that tool over the MCP (no repo-local reimplementation — the catalogue
 * is qpu's and is reused across repos via MCP), pins the bytes by their SHA-256, and writes .vitepress/data/catalog.json.
 * The movie component imports that file and paints one element per product, IN THE ORDER SERVED, each binding its
 * product's Lean theorem — so the movie IS a projection of the whole catalogue, organised as Lean organises it.
 *
 * Nothing here is authored: `catalog` regenerates the file from qpu; the content is pinned by SHA-256 so a copy that
 * no longer matches is refused. qpu's content is CC-BY-NC-ND (© Tsvetan Rouschev): the sealed blocks are kept verbatim
 * with their _meta.license, never adapted.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { sha256Sync } from '../../src/0/index.ts'
import { decided } from './status.ts'

export const CATALOG_FILE = '.vitepress/data/catalog.json'
export const QPU_MCP = 'https://qpu.uuidna.com/api/mcp'
export const CATALOG_TOOL = 'catalog'

export interface CatalogVariant {
  readonly address: string
  readonly params: Record<string, unknown>
  readonly testedBy: string
  readonly receipt: string
  readonly verified: boolean
}
export interface CatalogProduct {
  readonly title: string
  readonly slug: string
  readonly standard: string
  readonly tool: string
  readonly lean: { readonly module: string; readonly theorem: string }
  readonly variants: readonly CatalogVariant[]
  readonly address: string
  readonly sha256: string
  readonly _meta?: { readonly license?: string }
}
export interface Catalog {
  readonly pin: string
  readonly license: string
  readonly products: readonly CatalogProduct[]
}

/** Stable, key-sorted JSON — the one canonical form the pin is taken over, so the same catalogue always pins the same. */
export function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`
  if (value && typeof value === 'object') {
    const keys = Object.keys(value as Record<string, unknown>).sort()
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonical((value as Record<string, unknown>)[k])}`).join(',')}}`
  }
  return JSON.stringify(value ?? null)
}

/** The content-address of the products — SHA-256 of their canonical form. The pin written beside them. */
export function catalogDigest(products: readonly CatalogProduct[]): string {
  return sha256Sync(canonical(products))
}

const REQUIRED_PRODUCT: readonly (keyof CatalogProduct)[] = ['title', 'slug', 'standard', 'tool', 'lean', 'variants', 'address', 'sha256']
const REQUIRED_VARIANT: readonly (keyof CatalogVariant)[] = ['address', 'params', 'testedBy', 'receipt', 'verified']

/** Every way a catalogue departs from the contract or from its own pin. Empty means whole and pinned. */
export function catalogFindings(catalog: Catalog): string[] {
  const f: string[] = []
  if (!catalog || !Array.isArray(catalog.products)) return [`${CATALOG_FILE}: no products array — the catalogue is not a catalogue`]
  if (catalog.products.length === 0) f.push(`${CATALOG_FILE}: zero products — an empty catalogue paints nothing and the movie gate cannot hold over it`)
  catalog.products.forEach((p, i) => {
    for (const k of REQUIRED_PRODUCT) if (p[k] === undefined || p[k] === null || p[k] === '') f.push(`product ${i} (${p.slug ?? '?'}): missing ${String(k)}`)
    if (p.lean && (!p.lean.module || !p.lean.theorem)) f.push(`product ${i} (${p.slug}): lean must name both module and theorem`)
    if (Array.isArray(p.variants)) {
      if (p.variants.length === 0) f.push(`product ${i} (${p.slug}): no variants — a product with no vector is not tested`)
      p.variants.forEach((v, j) => {
        for (const k of REQUIRED_VARIANT) if (v[k] === undefined || v[k] === null) f.push(`product ${i} (${p.slug}) variant ${j}: missing ${String(k)}`)
        if (typeof v.verified !== 'boolean') f.push(`product ${i} (${p.slug}) variant ${j}: verified is not a boolean`)
      })
    }
  })
  const digest = catalogDigest(catalog.products)
  if (catalog.pin !== digest) f.push(`${CATALOG_FILE}: pin ${catalog.pin} does not match the content digest ${digest} — the file is not the catalogue qpu sealed`)
  return f
}

/**
 * verify:catalog (wired only once the file exists — see package.json). Absent file is "pending", not a failure:
 * qpu serves the `catalog` tool after it lands #216 and the Lean vector receipts, so until then there is nothing to pin.
 */
export function assertCatalogPinned(root: string = process.cwd()): void {
  const file = join(root, CATALOG_FILE)
  if (!existsSync(file)) {
    console.log(decided('catalog.pinned-and-whole', 0, {
      law: 'the movie is the product catalogue, pinned by SHA-256 and whole; absent is pending qpu\'s public `catalog` tool (served after #216 + the Lean vector receipts), not a counterexample',
      evidence: () => [],
    }))
    return
  }
  const catalog = JSON.parse(readFileSync(file, 'utf8')) as Catalog
  const findings = catalogFindings(catalog)
  console.log(`  ${catalog.products?.length ?? 0} product(s) in ${CATALOG_FILE}, pinned ${catalog.pin?.slice(0, 12)}…`)
  console.log(decided('catalog.pinned-and-whole', findings.length, {
    law: 'THE MOVIE IS THE CATALOGUE: .vitepress/data/catalog.json is exactly what qpu\'s `catalog` tool served — every product carries its Lean module+theorem and its receipt-verified variants, and the content pins by SHA-256. A field missing, a variant untested, or a pin that does not match is a catalogue the movie must not paint. THE WAY: run `npm run catalog` to regenerate it from qpu.',
    evidence: () => findings,
  }))
}

/** One page of the `catalog` tool over the MCP, using the MCP's own Payload paging (page/limit/where/sort/select). */
async function fetchCatalogPage(page: number, limit: number): Promise<{ products: CatalogProduct[]; totalPages: number; license: string }> {
  const res = await fetch(QPU_MCP, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: page, method: 'tools/call', params: { name: CATALOG_TOOL, arguments: { page, limit, sort: 'id' } } }),
  })
  const text = await res.text()
  const line = text.split('\n').map((l) => l.replace(/^data:\s?/, '')).filter((l) => l.trim().startsWith('{')).pop()
  if (!line) throw new Error(`catalog page ${page}: no JSON-RPC payload in response`)
  const msg = JSON.parse(line) as { error?: { message: string }; result?: unknown }
  if (msg.error) throw new Error(`catalog page ${page}: ${msg.error.message}`)
  const r = (msg.result ?? {}) as Record<string, unknown>
  const products = (r.products ?? (r.result as Record<string, unknown>)?.products ?? []) as CatalogProduct[]
  const totalPages = Number(r.totalPages ?? (r.result as Record<string, unknown>)?.totalPages ?? 1)
  const license = String(r.license ?? products[0]?._meta?.license ?? '')
  return { products, totalPages, license }
}

/** npm run catalog — read the whole catalogue from qpu's `catalog` tool and write it, pinned, verbatim. */
export async function writeCatalog(root: string = process.cwd(), limit = 50): Promise<void> {
  const first = await fetchCatalogPage(1, limit)
  const products = [...first.products]
  for (let page = 2; page <= first.totalPages; page++) products.push(...(await fetchCatalogPage(page, limit)).products)
  const catalog: Catalog = { pin: catalogDigest(products), license: first.license, products }
  mkdirSync(join(root, '.vitepress/data'), { recursive: true })
  writeFileSync(join(root, CATALOG_FILE), JSON.stringify(catalog) + '\n')
  console.log(`catalog: ${products.length} products (${products.reduce((n, p) => n + p.variants.length, 0)} variants) → ${CATALOG_FILE}, pinned ${catalog.pin.slice(0, 12)}…`)
}

/** catalog:spec — the pure core under test (fixtures in qpu's confirmed shape). Not a gate; run by hand. */
export function runCatalogSpecExit(_root: string = process.cwd(), _argv: readonly string[] = []): number {
  let fails = 0
  const check = (name: string, got: unknown, want: unknown) => {
    const g = JSON.stringify(got), w = JSON.stringify(want)
    if (g !== w) { fails++; console.log(`  FAIL ${name}: got ${g} want ${w}`) } else console.log(`  PASS ${name}`)
  }
  const variant = (verified: boolean, i: number): CatalogVariant => ({ address: `a${i}`, params: { tcId: i }, testedBy: 'native', receipt: `r${i}`, verified })
  const product = (slug: string, module: string, theorem: string, vs: CatalogVariant[]): CatalogProduct =>
    ({ title: slug, slug, standard: 'cnsa-2.0', tool: `ACVP-${slug}`, lean: { module, theorem }, variants: vs, address: `p-${slug}`, sha256: `s-${slug}` })
  const goods = [
    product('aes', 'src/pair/lean/proofs/pqc.lean', 'aes_gcm_vectors_hold', [variant(true, 1), variant(true, 2)]),
    product('sha2', 'src/pair/lean/proofs/roots.lean', 'sha2_256_vectors_hold', [variant(true, 3)]),
  ]
  const whole: Catalog = { pin: catalogDigest(goods), license: 'CC-BY-NC-ND-4.0', products: goods }

  check('a whole, pinned catalogue has no findings', catalogFindings(whole), [])
  check('digest is deterministic', catalogDigest(goods), catalogDigest(goods.map((p) => ({ ...p }))))
  check('an empty catalogue is refused', catalogFindings({ ...whole, products: [], pin: catalogDigest([]) }).length > 0, true)
  check('a wrong pin is caught', catalogFindings({ ...whole, pin: 'deadbeef' }).some((f) => f.includes('pin')), true)
  const missing = { ...whole, products: [{ ...goods[0], theorem: undefined, lean: { module: 'm', theorem: '' } } as unknown as CatalogProduct], pin: '' }
  check('a product missing its lean theorem is caught', catalogFindings(missing as Catalog).some((f) => f.includes('lean must name both')), true)
  const untested = { products: [product('x', 'src/pair/lean/proofs/corpus.lean', 'x_hold', [variant(false, 9)])] } as { products: CatalogProduct[] }
  check('an unverified variant keeps its product in the catalogue but is still shaped', catalogFindings({ ...untested, pin: catalogDigest(untested.products), license: '' } as Catalog), [])

  console.log(fails === 0 ? '  ALL PASS' : `  ${fails} FAIL`)
  return fails
}
