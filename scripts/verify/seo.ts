/**
 * A PAGE NOTHING LINKS TO IS A PAGE NOBODY REACHES.
 *
 * The author, on the call of 2026-12-23: use the Lean relations to tie the site together as real links, for
 * full SEO coverage. Measured before anything was written: of 647 machine-checked theorem pages, the only
 * tie between them was the file they share, so 637 had no incoming link at all. A crawler reaches such a
 * page from the feed alone, and a reader from nowhere.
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
  console.log(`seo: ${rows.length} theorem page(s) · ${links} relation link(s) · ${rows.length - orphans.length} page(s) linked to`)
  if (dead.length) throw new Error(`${dead.length} relation link(s) resolve to no page: ${dead.slice(0, 5).join(' · ')}`)
  console.log('seo.every-relation-resolves: holds — no counterexample')
  everyRatchet(() => {
    console.log(
      ratchet('seo.pages-nothing-links-to', orphans.length, {
        evidence: () => orphans.map((r) => `${r.slug}  ${r.name}`),
        law: 'a page no other page links to is reached from the feed alone, so its content is unique and unreachable at once: the relations a theorem computes with are its real links, and each fall here is one more page a crawler and a reader arrive at by meaning',
      }),
    )
  })
}
