/**
 * A PAGE NOTHING LINKS TO IS A PAGE NOBODY REACHES.
 *
 * The author, on the call of 2026-12-23: use the Lean relations to tie the site together as real links, for
 * full SEO coverage. Measured before anything was written: of 647 machine-checked theorem pages, the only
 * tie between them was the file they share, so 637 were reached by no relation at all.
 *
 * Said exactly, after a later measurement corrected this file's own first wording: those pages were never
 * unreachable. Every page is listed by the siblings of another page in its file, and no page in the corpus
 * sits in a file alone, so the count here is the pages no RELATION reaches — not the pages nothing links to.
 * It is still worth driving down, for a reason of its own: a sibling link says two theorems are filed
 * together, while a relation says what they share.
 *
 * A RELATION IS AN IDENTIFIER, NEVER A SHARED WORD. Two theorems are related by the definition they both
 * compute with — `digits`, `reflect`, `fib` — read from the `def` lines of the corpus itself. The first
 * version of the key reader harvested every lowercase identifier and so swept up the tactics, which made
 * two theorems "related via decide" when decide proves all 647: a key shared by everything says nothing.
 *
 * This gate holds the link graph: every relation resolves to a page that exists, and the number of pages
 * nothing links to may only fall.
 */

import { everyRatchet, ratchet } from './status.ts'

export async function assertSeoLinkGraph(root: string = process.cwd()): Promise<void> {
  const { leanPageRows } = await import('../../src/pair/formal/proofs/index.ts')
  const rows = leanPageRows(root)
  const slugs = new Set(rows.map((r) => r.slug))
  const incoming = new Map<string, number>()
  const dead: string[] = []
  for (const row of rows) {
    for (const rel of row.relations) {
      if (!slugs.has(rel.slug)) dead.push(`${row.name} → ${rel.slug} (no such page)`)
      incoming.set(rel.slug, (incoming.get(rel.slug) ?? 0) + 1)
    }
  }
  const orphans = rows.filter((r) => !incoming.has(r.slug))
  const links = rows.reduce((n, r) => n + r.relations.length, 0)
  console.log(`seo: ${rows.length} theorem page(s) · ${links} relation link(s) · ${rows.length - orphans.length} page(s) a relation reaches`)
  if (dead.length) throw new Error(`${dead.length} relation link(s) resolve to no page: ${dead.slice(0, 5).join(' · ')}`)
  console.log('seo.every-relation-resolves: holds — no counterexample')

  // WHAT THIS GATE COUNTS, SAID EXACTLY. Measured when the ratchet stood at 95: every one of those 95 pages
  // is already linked from the sibling list of another page in its file, and NO page in the corpus sits in a
  // file alone — so the pages a crawler cannot reach are none, and never were 637. The ratchet's old label,
  // "pages nothing links to", overstated what it measures. It measures the pages no RELATION reaches, which
  // is worth driving down for a different reason: a sibling link says only "proved in the same file", while
  // a relation says what two theorems share. The true reachability claim is asserted below, not ratcheted,
  // because a floor at zero is a law.
  const inSameFile = new Map<string, number>()
  for (const row of rows) inSameFile.set(row.file, (inSameFile.get(row.file) ?? 0) + 1)
  const unreachable = rows.filter((r) => !incoming.has(r.slug) && (inSameFile.get(r.file) ?? 1) < 2)
  if (unreachable.length) {
    throw new Error(
      `${unreachable.length} page(s) are reached by no relation and by no sibling either, so nothing on the site links to them: ${unreachable.slice(0, 5).map((r) => r.slug).join(' · ')}`,
    )
  }
  console.log(`seo.every-page-is-linked-from-another: holds — ${rows.length} page(s), each reached by a relation or by its file's siblings`)

  everyRatchet(() => {
    console.log(
      ratchet('seo.pages-nothing-links-to', orphans.length, {
        evidence: () => orphans.map((r) => `${r.slug}  ${r.name}  (siblings in ${r.file}: ${(inSameFile.get(r.file) ?? 1) - 1})`),
        law: 'the pages NO RELATION reaches — each is still linked from its file\'s sibling list, so none is unreachable; a sibling link says only that two theorems are proved in one file, while a relation says what they share, and each fall here is one more page a reader arrives at by meaning rather than by filing',
      }),
    )
  })
}
