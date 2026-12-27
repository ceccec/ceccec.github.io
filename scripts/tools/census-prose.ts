/**
 * census-prose — write the manifest's own figures from the filesystem census, never by hand.
 *
 * WHY THIS EXISTS. verify:figures refuses because three sentences in the quantum index state, in
 * words, how many of a seventeen-row manifest name no file. They were true when written and stopped
 * being true at b0429d88 ("site/: thirty documents VitePress has never built, removed"), which
 * deleted the folder holding the only rows that existed. Nothing re-derived them, so the figures
 * stayed at what somebody had typed while the tree moved underneath them.
 *
 * The repair is not a corrected number typed in its place, which would age the same way the moment
 * the next row lands or leaves. The figure comes off the census or it is not written. This composes
 * the claim from `censusPaths` — the same census the gate recomputes — and the gate and this tool
 * share one word table, so a figure the gate accepts is one this can produce.
 *
 * WHERE IT REFUSES, and why that is the point. A clause predicated on rows that exist has no subject
 * when none does: "the three that do are all outside the ±20% size tolerance" cannot be repaired by
 * substituting a figure, because there is nothing left for the clause to be about. Measurement
 * decides that the clause goes, not a judgement about how the sentence should read — the tolerance
 * comparison needs something to compare. A shape this cannot compose grammatically is reported and
 * left, rather than guessed at.
 *
 *   node … census-prose.ts            lists what the census says and what each sentence says
 *   node … census-prose.ts --write    writes the composed figures into the source
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { censusPaths, censusClaimsIn, censusableFiles, figureWord, type PathCensus } from '../verify/figures.ts'

/** A figure keeps the register it was written in: a word stays a word, a capital stays a capital. */
export function inRegister(measured: number, asWritten: string): string | null {
  if (/^[0-9]/.test(asWritten)) return String(measured)
  const word = figureWord(measured)
  if (word === null) return null
  return /^[A-Z]/.test(asWritten) ? word[0]!.toUpperCase() + word.slice(1) : word
}

export type Rewrite = { readonly line: number; readonly from: string; readonly to: string }
export type Refusal = { readonly line: number; readonly why: string; readonly text: string }

/**
 * THE CLAUSE THAT COLLAPSES. Handled before the figure substitutions, because substituting into it
 * first would produce "the none that do" and then nothing would notice.
 */
const VACUOUS = /([A-Za-z0-9]+) do not, and the ([A-Za-z0-9]+) that do are all outside the ±20% size tolerance\./

export function composeFor(body: string, census: PathCensus, claims: readonly { line: number; token: string; asserts: 'rows' | 'missing' | 'existing' }[]): { text: string; rewrites: Rewrite[]; refusals: Refusal[] } {
  const lines = body.split('\n')
  const rewrites: Rewrite[] = []
  const refusals: Refusal[] = []

  // The collapsing clause first, and only where the census says it has no subject left. Doing it
  // after the figure substitutions would write "the none that do" and nothing would notice.
  lines.forEach((ln, i) => {
    const m = VACUOUS.exec(ln)
    if (!m) return
    if (census.existing > 0) {
      const missing = inRegister(census.missing, m[1]!)
      const existing = inRegister(census.existing, m[2]!)
      if (missing === null || existing === null) { refusals.push({ line: i + 1, why: 'no word for the measured figure', text: ln.trim().slice(0, 110) }); return }
      const to = `${missing} do not, and the ${existing} that do are all outside the ±20% size tolerance.`
      if (to === m[0]) return
      lines[i] = ln.replace(VACUOUS, to)
      rewrites.push({ line: i + 1, from: m[0]!, to })
      return
    }
    const to = 'none of them does.'
    lines[i] = ln.replace(VACUOUS, to)
    rewrites.push({ line: i + 1, from: m[0]!, to })
  })

  /**
   * ONLY WHAT THE GATE POINTED AT. The first version of this matched the claim shape again on its
   * own and rewrote every line that resembled one: it turned "Every one of these seventeen rows"
   * into "Every seventeen of these seventeen rows", and put the word seventeen inside a template
   * literal computing a hue. A generator that re-derives which spans are claims will disagree with
   * the gate about it sooner or later, and the disagreement is written into the source. So the
   * claim list the gate produced is the input, and nothing else is touched: one token, on the line
   * the gate named, as a whole word, once.
   */
  for (const c of claims) {
    const want = inRegister(census[c.asserts], c.token)
    if (want === null) { refusals.push({ line: c.line, why: `no word for ${census[c.asserts]}`, text: (lines[c.line - 1] ?? '').trim().slice(0, 110) }); continue }
    if (want === c.token) continue
    const re = new RegExp(`\\b${c.token}\\b`)
    const at = [c.line - 1, c.line].find((i) => lines[i] !== undefined && re.test(lines[i]!))
    if (at === undefined) continue // the collapsing clause already took it
    const before = lines[at]!
    lines[at] = before.replace(re, want)
    rewrites.push({ line: at + 1, from: before.trim().slice(0, 110), to: lines[at]!.trim().slice(0, 110) })
  }

  return { text: lines.join('\n'), rewrites, refusals }
}

export function runCensusProse(root: string = process.cwd()): number {
  const write = process.argv.includes('--write')
  console.log('\n=== CENSUS PROSE — the figure comes off the census or it is not written ===')
  let touched = 0
  let composed = 0
  let refused = 0
  for (const file of censusableFiles(root)) {
    const census = censusPaths(file, root)
    if (!census) continue
    const stale = censusClaimsIn(file, root).filter((c) => c.stated !== census[c.asserts])
    if (stale.length === 0) continue
    const path = join(root, file)
    const body = readFileSync(path, 'utf8')
    const { text, rewrites, refusals } = composeFor(body, census, stale)
    console.log(`\n  ${file} — census: ${census.rows} row(s), ${census.missing} missing, ${census.existing} existing`)
    for (const c of stale) console.log(`    states ${c.token} as the ${c.asserts}, census says ${census[c.asserts]}  (line ${c.line})`)
    for (const r of rewrites) console.log(`    ${write ? 'WROTE' : 'WOULD WRITE'}  ${r.line}:  ${r.from}\n                   -> ${r.to}`)
    for (const r of refusals) { console.log(`    REFUSED  ${r.line}:  ${r.why}  —  ${r.text}`); refused++ }
    if (text !== body) composed++
    if (write && text !== body) { writeFileSync(path, text); touched++ }
  }
  if (composed === 0 && refused === 0) console.log('  nothing to compose — every census claim already comes off the census\n')
  else console.log(`\n  ${write ? `${touched} file(s) written` : `dry run over ${composed} file(s) — pass --write to compose`} · ${refused} refusal(s)\n`)
  return refused > 0 ? 1 : 0
}
