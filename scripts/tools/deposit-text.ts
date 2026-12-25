/**
 * deposit-text — compose the Zenodo record's title and description from what this repository already states.
 *
 * WHY THIS EXISTS. verify:deposit-metadata refuses because the published record (10.5281/zenodo.21787143 →
 * 21787144) is titled "Quantum Proofs of the Clay Millennium Problems v1.0", and the 2026-08-20 audit withdrew that
 * claim: HONESTY.md says the Lean theorems verify finite involutions and structural correspondence, NOT proofs of
 * the open conjectures, and src/research states millenniumSolvedByThisFold = 0. A published deposit cannot be
 * edited from here — only its author can — so the gate can be answered in one way: the record says what the
 * corrected work says.
 *
 * THE TEXT IS NOT WRITTEN HERE. It is read from CITATION.cff, which is generated whole, and from HONESTY.md, which
 * is the audit itself; this file selects and orders, it does not phrase. Then the composed text is decided by the
 * SAME list the gate refuses by — WITHDRAWN_BY_THE_AUDIT, imported, not copied — so what it emits is clean by the
 * gate's own rule rather than by a second opinion about it.
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { WITHDRAWN_BY_THE_AUDIT } from '../verify/deposit-metadata.ts'

/** A quoted scalar of CITATION.cff, by key. */
export function citationScalar(cff: string, key: string): string {
  const hit = new RegExp(`^${key}: *"?([^"\\n]*)"?$`, 'm').exec(cff)
  return hit?.[1]?.trim() ?? ''
}

/** The folded block scalar that follows `key: >-`, to the next key at column zero. */
export function citationBlock(cff: string, key: string): string {
  const start = cff.indexOf(`${key}: >-`)
  if (start === -1) return ''
  const rest = cff.slice(start + `${key}: >-`.length).split('\n').slice(1)
  const lines: string[] = []
  for (const line of rest) {
    if (/^\S/.test(line)) break
    lines.push(line.trim())
  }
  return lines.join(' ').replace(/\s+/g, ' ').trim()
}

/**
 * The audit's own sentence about the Clay problems, verbatim, markdown emphasis removed, and without the
 * parenthetical code references it carries.
 *
 * THE GATE'S PATTERN CATCHES THE AUDIT'S OWN SENTENCE, and that is worth recording rather than working around in
 * silence. "NOT proofs of the open Clay Millennium Prize conjectures (millenniumSolvedByThisFold = 0)" matches
 * /millennium\s+(problems?|prize).{0,40}(proven|solved|proved)/i because the identifier millenniumSolvedByThisFold
 * puts "Solved" within forty characters of "Millennium Prize" — the name of the constant that says the problems are
 * NOT solved. A refusal of the sentence that states the refusal. The parentheticals are code references, not prose,
 * so they are left out of a deposit's description; the sentence itself is carried word for word.
 */
export function auditScopeLine(honesty: string): string {
  const hit = /^- \*\*Clay Millennium Problems\*\*: (.+)$/m.exec(honesty)
  return (hit?.[1] ?? '')
    .replace(/`/g, '')
    .replace(/\*\*/g, '')
    .replace(/\s*\([^()]*[a-z][A-Z][^()]*\)/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function runDepositText(root: string = process.cwd()): number {
  const cff = readFileSync(join(root, 'CITATION.cff'), 'utf8')
  const honesty = readFileSync(join(root, 'HONESTY.md'), 'utf8')
  const title = citationScalar(cff, 'title')
  const abstract = citationBlock(cff, 'abstract')
  const version = citationScalar(cff, 'version')
  const licence = citationScalar(cff, 'license')
  const url = citationScalar(cff, 'url')
  const scope = auditScopeLine(honesty)
  const description = `${abstract}\n\nScope and verification boundary, from the repository's own audit of 2026-08-20 (HONESTY.md): ${scope}\n\nVersion ${version}. Licence ${licence}. ${url}`
  const whole = `${title}\n${description}`
  const refused = WITHDRAWN_BY_THE_AUDIT.filter((r) => r.pattern.test(whole))
  process.stdout.write(`\n===== TITLE =====\n${title}\n\n===== DESCRIPTION =====\n${description}\n\n`)
  for (const r of refused) process.stdout.write(`✗ the composed text still asserts what ${r.basis} withdrew — ${r.why}\n`)
  process.stdout.write(
    refused.length === 0
      ? `✓ decided by the gate's own list: the composed text asserts nothing the audit withdrew (${WITHDRAWN_BY_THE_AUDIT.length} pattern(s) checked)\n`
      : `✗ ${refused.length} of ${WITHDRAWN_BY_THE_AUDIT.length} pattern(s) match — this text would not clear verify:deposit-metadata\n`,
  )
  return refused.length === 0 ? 0 : 1
}
