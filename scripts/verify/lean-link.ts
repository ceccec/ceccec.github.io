/**
 * 237 PROVED THEOREMS, LINKED TO NOTHING.
 *
 * The author's rule, 2026-12-22: "lean is referenced so integers are replaced by theorem references and each
 * theorem name is the axiom it represents". A movie theorem is drawn from Lean when LEAN_SEALED_REGISTRY
 * names the kernel theorems that decide it; 686 are drawn from a title keyword instead.
 *
 * Nothing was missing. src/pair carries 365 theorems the kernel accepts, and the registry references 126 of
 * them: 237 proved theorems address no title at all. The movie was falling back to templates while its own
 * corpus held the references, so the work here is linking, not proving — reuse the sealed fold, as
 * src/0/README.md says, do not re-infer it.
 *
 * THE MATCH IS COMPUTED, NOT CHOSEN. qpu's leads door states the rule it uses for the same problem: "the
 * textbook theorem sharing the most words with the lead addresses it and its example names the tool; the
 * unaddressed stay open". This file applies that rule verbatim to the corpus — a theorem's own name, split
 * at its underscores, against the title's words — and links only where one title shares strictly more words
 * than any other. Where two titles tie, nothing is linked and the theorem stays open: a tie is the rule
 * saying it does not know, and a gate that guesses there invents its findings.
 *
 *   scan     `npm run scan:lean-link`     — every unlinked theorem and the title its words address
 *   codemod  `npm run codemod:lean-link`  — writes those rows into LEAN_SEALED_REGISTRY
 *   gate     `npm run verify:lean-link`   — the count of proved-but-unlinked theorems may only fall
 */

import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

import { everyRatchet, ratchet } from './status.ts'

const REGISTRY_FILE = 'src/pair/formal/proofs/index.ts'

/** A theorem the kernel accepts, as its own file declares it. */
export type DeclaredTheorem = { name: string; leanFile: string }

/** Words that carry no subject: they would match every title equally. */
const EMPTY_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'be', 'of', 'in', 'on', 'at', 'to', 'by', 'for', 'and', 'or', 'not',
  'its', 'it', 'as', 'with', 'from', 'that', 'this', 'has', 'have', 'no', 'any', 'every', 'each', 'one',
  'two', 'three', 'all', 'more', 'than', 'over', 'under', 'into', 'out', 'up', 'down', 'so', 'then',
])

export function words(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 2 && !EMPTY_WORDS.has(w)),
  )
}

function leanFilesUnder(root: string, dir: string): string[] {
  const out: string[] = []
  const walk = (at: string): void => {
    for (const entry of readdirSync(at)) {
      const path = join(at, entry)
      if (statSync(path).isDirectory()) walk(path)
      else if (entry.endsWith('.lean')) out.push(path)
    }
  }
  walk(join(root, dir))
  return out
}

/** Every theorem or lemma the Lean corpus declares, with the file that declares it. */
export function declaredTheorems(root: string = process.cwd()): DeclaredTheorem[] {
  const found: DeclaredTheorem[] = []
  for (const absolute of leanFilesUnder(root, 'src/pair')) {
    const leanFile = relative(root, absolute)
    for (const m of readFileSync(absolute, 'utf8').matchAll(/^\s*(?:theorem|lemma)\s+([A-Za-z_][A-Za-z_0-9]*)/gm)) {
      found.push({ name: m[1]!, leanFile })
    }
  }
  return found
}

/** The theorem names LEAN_SEALED_REGISTRY already references. */
export function referencedNames(root: string = process.cwd()): Set<string> {
  const text = readFileSync(join(root, REGISTRY_FILE), 'utf8')
  const start = text.indexOf('export const LEAN_SEALED_REGISTRY')
  const end = text.indexOf('\n]', start)
  const body = text.slice(start, end)
  const names = new Set<string>()
  for (const group of body.matchAll(/theorems: \[([^\]]*)\]/g)) {
    for (const raw of group[1]!.split(',')) {
      const name = raw.trim().replace(/^["']|["']$/g, '')
      if (name) names.add(name)
    }
  }
  return names
}

/** The titles the registry already decides — a title is linked once, by the theorems that decide it. */
export function linkedTitles(root: string = process.cwd()): Set<string> {
  const text = readFileSync(join(root, REGISTRY_FILE), 'utf8')
  const start = text.indexOf('export const LEAN_SEALED_REGISTRY')
  const end = text.indexOf('\n]', start)
  return new Set([...text.slice(start, end).matchAll(/\{ theorem: "([^"]+)"/g)].map((m) => m[1]!))
}

/**
 * THE ONE RULE, as qpu's leads door states it: the theorem sharing the most words with a title addresses
 * it, and a tie addresses nothing. Returned with the words themselves, because a link a reader cannot check
 * is a link nobody can argue with.
 */
export function addressedBy(
  theorem: string,
  titles: readonly string[],
): { title: string; shared: string[] } | null {
  const own = words(theorem.replace(/_/g, ' '))
  if (own.size < 2) return null
  let best: { title: string; shared: string[] } | null = null
  let bestCount = 0
  let tied = false
  for (const title of titles) {
    const shared = [...words(title)].filter((w) => own.has(w))
    if (shared.length > bestCount) {
      bestCount = shared.length
      best = { title, shared }
      tied = false
    } else if (shared.length === bestCount && bestCount > 0) {
      tied = true
    }
  }
  // Two words of the theorem's own name, at least, and no tie: fewer is a coincidence, a tie is a shrug.
  if (!best || bestCount < 2 || tied) return null
  return best
}

export type Proposal = { name: string; leanFile: string; title: string; shared: string[] }

/** Every proved theorem the registry does not reference, with the title its own words address. */
export function proposals(root: string, titles: readonly string[]): { linked: Proposal[]; open: DeclaredTheorem[] } {
  const referenced = referencedNames(root)
  const unlinked = declaredTheorems(root).filter((t) => !referenced.has(t.name))
  const linked: Proposal[] = []
  const open: DeclaredTheorem[] = []
  for (const t of unlinked) {
    const hit = addressedBy(t.name, titles)
    if (hit) linked.push({ ...t, title: hit.title, shared: hit.shared })
    else open.push(t)
  }
  return { linked, open }
}

export function assertLeanLink(root: string = process.cwd()): void {
  const referenced = referencedNames(root)
  const unlinked = declaredTheorems(root).filter((t) => !referenced.has(t.name))
  console.log(
    `lean-link: ${declaredTheorems(root).length} declared · ${referenced.size} referenced · ${unlinked.length} proved and linked to no title`,
  )
  everyRatchet(() => {
    console.log(
      ratchet('lean-link.unlinked-theorems', unlinked.length, {
        evidence: () => unlinked.map((t) => `${t.leanFile}  ${t.name}`),
        law: 'a theorem the kernel accepts addresses a title or is dead weight: the movie draws from a template while its own corpus holds the reference, and each fall here is one more animation drawn from Lean',
      }),
    )
  })
}

/** The movie's own titles, and which of them no Lean name decides yet. */
export async function movieTitles(): Promise<{ all: string[]; withoutLean: string[] }> {
  const { proofAnimations } = await import('../../src/thunder/waves/index.ts')
  const anim = proofAnimations()
  return {
    all: anim.specs.map((s: { theorem: string }) => s.theorem),
    withoutLean: anim.specs
      .filter((s: { witness?: { form?: string } }) => s.witness?.form !== 'lean')
      .map((s: { theorem: string }) => s.theorem),
  }
}

export async function runScan(root: string = process.cwd()): Promise<number> {
  const { withoutLean } = await movieTitles()
  const { linked, open } = proposals(root, withoutLean)
  const byTitle = new Map<string, Proposal[]>()
  for (const p of linked) byTitle.set(p.title, [...(byTitle.get(p.title) ?? []), p])
  for (const [title, rows] of [...byTitle].sort((a, b) => b[1].length - a[1].length).slice(0, 40)) {
    console.log(`  ${title}`)
    for (const r of rows) console.log(`      ${r.name}  [${r.shared.join(' ')}]  ${r.leanFile}`)
  }
  console.log(
    `scan:lean-link — WEAK, BY SHARED WORDS ONLY (a route, never a decision): ${linked.length} theorem(s) ` +
      `touch ${byTitle.size} title(s) of the ${withoutLean.length} without a Lean name; ${open.length} touch none. ` +
      'No row is written from this: see the note above.',
  )
  return 0
}

/**
 * THERE IS NO CODEMOD HERE, AND THAT IS THE FINDING.
 *
 * The first version of this file had one: it wrote a registry row for every title the shared-word rule
 * addressed. Run against the corpus it proposed eighteen, and reading them is the whole argument against
 * it — "every even perfect number is triangular" linked to six_is_the_first_perfect_number_and_a_tetrahedron
 * _sums_to_720, which decides one number and not the statement; "units of ℤ[i] are exactly {±1,±i}" linked
 * to the_binary_units_tile_the_thousand_exactly, which shares the two words and nothing else.
 *
 * A registry row is a claim that these theorems DECIDE this title. Shared words cannot establish that, and
 * qpu's own door says so in its answers: it labels such a route "routed (weak, by shared words)" and leaves
 * the lead open. A wrong row is worse than a template, because the animation it draws looks proved.
 *
 * And the sound rule — the author's own, that each theorem name IS the axiom it represents — was measured
 * against the corpus: of the 239 proved theorems the registry does not reference, ZERO have a name that is
 * one of the 686 unlinked titles, and zero have a name contained in one. So this floor does not fall by
 * linking what exists. It falls when a title gets the Lean that decides it, drawn from a door that serves
 * it, which is not a thing a codemod may invent.
 */
