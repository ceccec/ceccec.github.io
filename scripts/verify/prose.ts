/**
 * PROSE ON A PAGE COMES FROM ITS FIRST SOURCE, OR IT IS A CLAIM SOMEBODY TYPED.
 *
 * The author, 2026-12-23: for mathematics and numbers the first source is Lean, MathLeap and NIST/CODATA,
 * and everything downstream uses that prose "без право на никакви свободни вариации".
 *
 * Audited against my own work and it failed: three section headings on the Lean theorem page were written
 * by me — 'Computes with', 'Measured against', 'All machine-checked theorems'. No door serves a heading
 * (qpu's prose door answers about params and Hz; attest serves names and addresses), so none was invented
 * in their place. The relation section is now named by the field the data carries, the standards section by
 * the door the seal records as having served them, and the feed link by the site's own title.
 *
 * This gate counts what is left: a phrase of two or more words written into a template rather than read
 * from data. Every one is a reader-facing claim with no source behind it, and the count may only fall.
 */

import { everyRatchet, ratchet } from './status.ts'

export const SURFACE = '.vitepress/theme/components/LeanTheoremPages.vue'

/** Every multi-word phrase a template states itself, rather than interpolating from data. */
export function handWrittenPhrases(template: string): readonly string[] {
  const found = new Set<string>()
  const body = template.replace(/<!--[\s\S]*?-->/g, '')
  // Text between tags, and anything passed to the translate helper. A phrase that is one word is a name or
  // an identifier; two words or more is a sentence fragment somebody composed.
  for (const m of body.matchAll(/>([^<>{}]+)</g)) {
    const text = m[1]!.replace(/&nbsp;/g, ' ').trim()
    if (text.split(/\s+/).filter((w) => /[A-Za-z]/.test(w)).length >= 2) found.add(text.slice(0, 80))
  }
  for (const m of body.matchAll(/tr\('([^']+)'\)/g)) {
    if (m[1]!.split(/\s+/).length >= 2) found.add(m[1]!.slice(0, 80))
  }
  return [...found]
}

export async function assertProseFromSource(root: string = process.cwd()): Promise<void> {
  const fs = await import('node:fs')
  const path = await import('node:path')
  const at = path.join(root, SURFACE)
  if (!fs.existsSync(at)) throw new Error(`${SURFACE} is absent, so the page whose prose this gate holds cannot be read`)
  const src = fs.readFileSync(at, 'utf8')
  const start = src.indexOf('<template>')
  const end = src.lastIndexOf('</template>')
  if (start < 0 || end < 0) throw new Error(`${SURFACE} carries no template, so there is nothing to hold`)
  const phrases = handWrittenPhrases(src.slice(start, end))
  console.log(`prose: ${SURFACE} states ${phrases.length} phrase(s) of its own`)
  everyRatchet(() => {
    console.log(
      ratchet('prose.hand-written-phrases', phrases.length, {
        evidence: () => phrases,
        law: 'a phrase a template states itself is a reader-facing claim with no source behind it: the meaning of a page comes from Lean, from a door or from the tree\'s own computed data, and each fall here is one less sentence whose only authority is that somebody typed it',
      }),
    )
  })
}
