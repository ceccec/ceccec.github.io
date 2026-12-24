/**
 * WHAT A TEMPLATED ANIMATION IS MISSING, measured rather than assumed.
 *
 * verify:movie counts the theorems whose animation is drawn from a title keyword rather than from their own
 * proof, and holds that count to a floor that may only fall. It does not say WHY each one is there, and the
 * difference matters before anyone is sent to close the gap: a theorem that carries an algebraic statement is
 * waiting for a proof, while a theorem whose title is prose with no proposition in it is waiting for an
 * algebra, and no agent — paid, keyless or human — can decide a claim that was never stated.
 *
 * Measured 2026-12-24 through psg's keyless external AI adapters: of eight asks against four of these titles,
 * two answers came back and the QPU rejected both. The one title both providers attempted reads "quantum
 * accuracy — exact where claimed, bounded where approximate", which asserts nothing a `decide` can close.
 * That is the observation this gate turns into a number.
 *
 * It reads the same two sources verify:movie reads and asks the corpus's own extractor, the one that already
 * decides what counts as an algebraic statement everywhere else (src/3/7/index.ts). Nothing here invents a
 * statement: the extractor returns a SUBSTRING of the title or nothing at all.
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { extractAlgebraicStatement } from '../../src/3/7/index.ts'
import { proofAnimations } from '../../src/thunder/waves/index.ts'
import { ratchet } from './status.ts'

/** The theorems verify:movie counts as drawn from a template: neither witnessed nor derived from a proof's numbers. */
export function templatedTheorems(root: string): readonly string[] {
  const anim = proofAnimations()
  const derivedFile = join(root, '.vitepress/data/proof-witnesses.json')
  const derived = new Set(Object.keys(JSON.parse(readFileSync(derivedFile, 'utf8')) as Record<string, unknown>))
  return anim.drawnFromATemplate.filter((t) => !derived.has(t))
}

/**
 * Of those, the ones whose own title states something algebraic, and the ones whose title states nothing.
 * `stated` is the extractor's verbatim substring, so a reader can check the call rather than trust it.
 */
export function statementsAmongTemplated(root: string): {
  readonly stated: readonly { readonly theorem: string; readonly statement: string }[]
  readonly unstated: readonly string[]
} {
  const stated: { theorem: string; statement: string }[] = []
  const unstated: string[] = []
  for (const theorem of templatedTheorems(root)) {
    const statement = extractAlgebraicStatement(theorem)
    if (statement && statement.trim()) stated.push({ statement, theorem })
    else unstated.push(theorem)
  }
  return { stated, unstated }
}

export function assertTemplatedTheoremsCarryAStatement(root: string = process.cwd()): void {
  const { stated, unstated } = statementsAmongTemplated(root)
  const total = stated.length + unstated.length
  console.log(
    `  ${total} theorem animation(s) drawn from a template · ${stated.length} carry an algebraic statement in their own title · ${unstated.length} carry none`,
  )
  console.log(
    ratchet('movie.templated-theorems-with-no-statement', unstated.length, {
      evidence: () => unstated,
      law: 'a templated theorem whose title states no proposition cannot be closed by any agent, because there is no claim to decide; the count may only fall',
    }),
  )
}

if (import.meta.url === `file://${process.argv[1]}`) {
  assertTemplatedTheoremsCarryAStatement(join(import.meta.dirname, '../..'))
}
