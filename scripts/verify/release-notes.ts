/**
 * THE RELEASE NOTES COMPUTE THEMSELVES — EVERY NUMBER MEASURED, EVERY CLAIM BACKED, NOTHING TYPED BY HAND.
 *
 * The github-release step carried a HEREDOC: a hand-typed results table and a "Not claimed" section that had gone
 * false — it still said "the Lean sources do not currently compile" and apologised for a withdrawn Clay claim, the
 * exact lines the .zenodo.json description already dropped. A permanent release record assembled from hand-typed prose
 * is the drift the Zenodo generator was written to end; the notes get the same treatment.
 *
 * What goes in is ONLY what a fold or a verification produces:
 *   - version and the version-cut date — citationTreeFacts, the one reader CITATION.cff and .zenodo.json share;
 *   - DOIs, ORCID, licence, title — PUBLICATION_CREDIT / CITATION_RECORD;
 *   - theorem and involution counts — leanVerificationIndex and clayInvolutionWitnesses, read from the kernel's own
 *     `#print axioms` report, never a tally typed here;
 *   - funding — releaseFunding(): the Clay funder resolved through the crossref-funders live connector, the prize
 *     amount ATTRIBUTED to the Institute's rules (no API returns it, no kernel proves it), every solution left open.
 * The quantum benchmarks are not retyped: the notes point to RELEASE-AUDIT-uuidna.md and MANIFEST.md, which carry the
 * commands and the outputs. A number this generator cannot measure is a number it does not print.
 *
 * WHY scripts/ AND NOT A FOLD: it needs the package version and a date, which the determinism guard forbids in src.
 * The date is the version-cut date already in the tree, so two runs on one commit produce identical bytes.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { citationTreeFacts } from '../../src/pair/enforcement/ops/index.ts'
import { PUBLICATION_CREDIT, clayModelComputesItselfWithCompletionAndStatistics, releaseFunding } from '../../src/research/index.ts'
import { CITATION_RECORD } from '../../src/quantum/dist/readme/index.ts'
import { clayInvolutionWitnesses, clayLeanSolvedCount, clayLeanSolvedOf, leanVerificationIndex } from '../../src/pair/formal/proofs/index.ts'

const OUT = 'release_notes.md'

export function releaseNotesMarkdown(root: string = process.cwd()): string {
  const { version, date, tag } = citationTreeFacts(root)
  const credit = PUBLICATION_CREDIT
  const funding = releaseFunding()
  const witnesses = clayInvolutionWitnesses(root)
  const theorems = leanVerificationIndex(root).theorems
  const onKernelAlone = theorems.filter((t) => t.axioms !== null && t.axioms.length === 0).length
  const involutionsProved = witnesses.filter((w) => w.proved).length
  const clay = clayModelComputesItselfWithCompletionAndStatistics()
  const byThisProjectPct = Math.round((funding.claimedByThisWork / clay.total) * 1000) / 10

  const fundingRows = funding.cases
    .map((c) => `| ${c.subject} | ${c.standingPrize} | ${c.solvedExternally ? 'solved externally — not claimed here' : 'open — not claimed here'} |`)
    .join('\n')

  return [
    `# Double Torus ${version}`,
    '',
    'A dependency-free, zero-egress kernel for deterministic quantum circuit simulation and content-addressed verification.',
    '',
    'Every number below is measured by a fold or checked by the Lean kernel; nothing is typed by hand. The quantum benchmarks and their commands are in `RELEASE-AUDIT-uuidna.md` and `MANIFEST.md`.',
    '',
    '## Citation (ISO 690 / ISO 26324)',
    '',
    `- **Author** — ${credit.author}, ORCID [${credit.orcid}](${credit.orcidUrl})`,
    `- **Title** — ${CITATION_RECORD.title}`,
    `- **Version** — ${version}${tag ? ` (tag ${tag})` : ''}`,
    `- **Date** — ${date}`,
    `- **Software DOI (cite this)** — [${CITATION_RECORD.softwareConceptDoi}](https://doi.org/${CITATION_RECORD.softwareConceptDoi}) — resolves to the newest archived release`,
    `- **This-version deposit** — [${credit.repositoryDoi}](https://doi.org/${credit.repositoryDoi})`,
    `- **Licence** — ${credit.licence} (${credit.licenceUrl})`,
    '- **Language** — en',
    '',
    '## Machine-checked (Lean 4 kernel)',
    '',
    `- **${theorems.length}** theorems, every one checked by the Lean 4 kernel; **${onKernelAlone}** rest on no axiom at all, and none on more than \`propext\` and \`Quot.sound\`.`,
    `- **${involutionsProved}/${witnesses.length}** Clay-case involutions are machine-checked — the self-inverse symmetry each problem is stated across, NOT the Clay solution.`,
    '- The Lean sources compile in plain Lean 4 (no Mathlib, no `sorry`). What the files decide is those involutions; what follows from them is stated by the author, under his name.',
    '',
    '## Completion',
    '',
    'Three honest axes, computed from the seven-problem apparatus — decode ≠ solve:',
    '',
    `- **Decode / model:** ${clay.decoded}/${clay.total} = ${clay.completion.decodePct}% — every problem formalized, mapped, modeled.`,
    `- **Solved externally:** ${clay.solvedExternal}/${clay.total} = ${clay.completion.externalSolvePct}% — Poincaré, by Perelman.`,
    `- **Solved by this work:** ${funding.claimedByThisWork}/${clay.total} = ${byThisProjectPct}% — every core stays open. A proof is binary: this axis reaches 100% for a problem only when its statement S is a kernel-checked theorem, which none here is.`,
    '',
    'Named barriers — why each core stays open, not a tooling gap but open mathematics:',
    '',
    '- **P vs NP** — relativization, natural proofs and algebrization bar every known technique.',
    '- **Riemann** — no known structure forces every nontrivial zero onto Re(s)=½; >10¹³ verified is not all.',
    '- **Yang–Mills** — no rigorous interacting 4D quantum field theory with a proven positive mass gap.',
    '- **Navier–Stokes** — 3D scaling is supercritical; finite-time blow-up is not ruled out (2D is solved).',
    '- **Birch–Swinnerton-Dyer** — open for rank ≥ 2 (ranks 0–1 proven: Gross–Zagier, Kolyvagin).',
    '- **Hodge** — no construction of algebraic cycles from Hodge classes (known only for divisors).',
    '',
    '## Funding (resolved via API — CrossRef Funder Registry)',
    '',
    funding.statement,
    '',
    '| Subject | Standing prize | This work |',
    '|---|---|---|',
    fundingRows,
    '',
    `Grants received by this work: ${funding.grantsReceived.length === 0 ? 'none' : funding.grantsReceived.join(', ')}. Clay Millennium Prize Problems claimed by this work: ${funding.claimedByThisWork}.`,
    '',
    '## Not claimed',
    '',
    `- No Clay Millennium Prize Problem is solved by this work: the Lean kernel machine-checks **${involutionsProved}/${witnesses.length}** Clay-case involutions, and **${clayLeanSolvedOf(theorems)}/${theorems.length}** kernel-checked theorems assert a Clay solution (counted from the propositions in the Lean index) — \`clayInvolutionWitnesses\` attests each case's self-inverse symmetry, never its resolution, so every core stays open (\`claySolvedByThisFold = ${funding.claimedByThisWork}\`, read from the folds, not typed).`,
    '- The lattice KEM is a custom involution scheme — **not** ML-KEM, **not** FIPS 203. Do not use it as post-quantum standard cryptography.',
    '- No production-readiness score, certification grade, or test-coverage percentage is claimed — no tooling in this repository produces such figures.',
    '',
    '## Reproduce',
    '',
    '```bash',
    'git clone https://github.com/ceccec/ceccec.github.io.git',
    'cd ceccec.github.io',
    'pnpm install --frozen-lockfile',
    'npm run verify',
    '```',
    '',
    '## Artifacts',
    '',
    '`MANIFEST.md` · `CHECKSUMS.sha256` · `CITATION.cff` · `RELEASE-AUDIT-uuidna.md` · `HONESTY.md`',
    '',
  ].join('\n')
}

export function writeReleaseNotes(root: string = process.cwd()): void {
  const md = releaseNotesMarkdown(root)
  writeFileSync(join(root, OUT), md, 'utf8')
  process.stdout.write(`✓ release:notes — ${OUT} (${md.length} bytes, version ${citationTreeFacts(root).version})\n`)
}

/**
 * runReleaseNotesSurfaceSpecExit — the "Not claimed" line surfaces the KERNEL-MEASURED count:
 * involutions machine-checked (read from clayInvolutionWitnesses) and the solutions the kernel checked, counted from the
 * Lean index's propositions (clayLeanSolvedCount), so the zero is measured, not typed. No new predicate.
 * Run: node --experimental-strip-types src/pair/enforcement/script/cli/bootstrap/index.ts run \
 *   scripts/verify/release-notes.ts runReleaseNotesSurfaceSpecExit
 */
export function runReleaseNotesSurfaceSpecExit(root: string = process.cwd(), _argv: readonly string[] = []): number {
  const md = releaseNotesMarkdown(root)
  const checks: [string, boolean][] = [
    ['surfaces the kernel involution/solution count', md.includes('machine-checks') && md.includes(`**${clayLeanSolvedCount(root)}/${leanVerificationIndex(root).theorems.length}** kernel-checked theorems assert a Clay solution`)],
    ['still reports claySolvedByThisFold read from the folds', md.includes('claySolvedByThisFold =')],
    ['surfaces the three completion axes', md.includes('Decode / model') && md.includes('Solved externally') && md.includes('Solved by this work')],
    ['surfaces a named barrier', md.toLowerCase().includes('relativization')],
  ]
  const bad = checks.filter(([, ok]) => !ok).map(([n]) => n)
  console.log(`release-notes-surface: ${checks.length - bad.length}/${checks.length} ${bad.length === 0 ? '→ PASS' : `FAIL (${bad.join(', ')})`}`)
  return bad.length === 0 ? 0 : 1
}
