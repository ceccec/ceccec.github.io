/**
 * THE MANIFEST COMPUTES ITSELF.
 *
 * Replaces PUBLICATION-README.md, PEER-REVIEW-GUIDE.md and VERIFICATION-MANIFEST.md —
 * 49KB of hand-written prose whose every quantitative claim had drifted from the code
 * (92% coverage, GOLD 92/100, 1,646/1,790 paths, 761/761 theorems — none measured).
 *
 * A number a human types is a number that rots. Every figure below is read from the
 * folds at write time, so the document cannot disagree with the system it describes.
 * `manifestDrift()` asserts the committed file still equals the computed text, which is
 * the same contract readmeSignatureValid() already applies to README.md.
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { computedWebManifest } from '../../src/wind/site/index.ts'
import { readmeMarkdown } from '../../src/quantum/dist/index.ts'
import { readmeStandardsConformance } from '../../src/quantum/dist/readme/index.ts'
import { PUBLICATION_CREDIT } from '../../src/research/index.ts'
import { THEOREM_ATOM_SEED } from '../../src/4/6/index.ts'
import { leanInvolutionCorpus } from '../../src/pair/formal/proofs/index.ts'
import { theoremPagePaths } from '../../src/wind/routes/corpus/index.ts'
import { toUuid } from '../../src/0'
import { quantumTestFramework, quantumAlgorithmBenchmarks } from '../../src/quantum/testing'
import { quantumTestCoverageReport } from '../../src/quantum'
import { productionDeploymentAssessment } from '../../src/quantum'
import {
  theVortexNeverTouchesTheAxisAndReflectionIsTheOnlyBridge,
  rosettaRotationClosesAtSevenTransposeCoversThirtySix,
  waterSplitIsAnInvolutionSoNoSurplusExists,
  thePollutionIsTheFuelNotTheWater,
} from '../../src/quantum/dynamics'
import { driftDetectionMeasuresRatherThanDeclares } from '../../src/quantum'
import { crossUuidIsAnAuthenticationTagNotASignature } from '../../src/quantum/solution/cli'
import { censusIsDerivedFromHomologyAndTheDigitLattice, SOURCE_REPO } from '../../src/3/7'
import { nuclearMagicNumbersAreSpinOrbitNotFiveArithmetic, fourThirtyTwoHertzIsAcousticNotNuclear, merkabaCounterRotationNullsTheAxis, colourMapsAreTwoMapsAndOnlyOneRoundTrips } from '../../src/fire/physics'

const MANIFEST = 'MANIFEST.md'

export function manifestMarkdown(): string {
  const fw = quantumTestFramework()
  const cov = quantumTestCoverageReport()
  const dep = productionDeploymentAssessment()
  const bench = quantumAlgorithmBenchmarks()
  const executed = bench.filter((b) => b.executed)
  const skipped = [...new Set(bench.filter((b) => !b.executed).map((b) => b.algorithmName))]

  const folds = [
    ['vortex-axis-bridge', theVortexNeverTouchesTheAxisAndReflectionIsTheOnlyBridge()],
    ['rosetta-rotation', rosettaRotationClosesAtSevenTransposeCoversThirtySix()],
    ['water-involution', waterSplitIsAnInvolutionSoNoSurplusExists()],
    ['pollution-is-fuel', thePollutionIsTheFuelNotTheWater()],
    ['drift-measures', driftDetectionMeasuresRatherThanDeclares()],
    ['cross-uuid-is-a-mac', crossUuidIsAnAuthenticationTagNotASignature()],
    ['census-derived', censusIsDerivedFromHomologyAndTheDigitLattice()],
    ['magic-numbers', nuclearMagicNumbersAreSpinOrbitNotFiveArithmetic()],
    ['432-acoustic', fourThirtyTwoHertzIsAcousticNotNuclear()],
    ['merkaba-axis-null', merkabaCounterRotationNullsTheAxis()],
    ['colour-maps', colourMapsAreTwoMapsAndOnlyOneRoundTrips()],
  ] as const

  const L: string[] = []
  L.push('# MANIFEST — computed, not written')
  L.push('')
  L.push('*Every figure here is read from the folds when this file is generated.*')
  L.push('*Regenerate with `npm run manifest`. Drift is a build failure.*')
  L.push('')
  L.push('## Measured')
  L.push('')
  L.push('| Measure | Value |')
  L.push('|---|---|')
  L.push(`| Executed tests passing | ${fw.testsPassed} / ${fw.testsRun} |`)
  L.push(`| Benchmarks executed | ${executed.length} |`)
  L.push(`| Benchmarks with no implementation | ${skipped.length} — ${skipped.join(', ')} |`)
  L.push(`| Export-reference coverage | ${(cov.averageCoverage * 100).toFixed(1)}% (${cov.metrics.reduce((n, m) => n + m.symbolsNamedByTests, 0)} of ${cov.metrics.reduce((n, m) => n + m.exportedSymbols, 0)} symbols, ${cov.totalModules} modules) |`)
  L.push(`| Checkable requirements met | ${dep.requirementsMet} / ${dep.requirementsCheckable} |`)
  L.push(`| Requirements not determinable from source | ${dep.requirementsUnverifiable} |`)
  L.push(`| Readiness status | ${dep.status} |`)
  L.push('')
  L.push('## Algorithms that execute')
  L.push('')
  L.push('| Algorithm | Input size | Queries | Speedup | Success |')
  L.push('|---|---|---|---|---|')
  for (const b of executed) {
    L.push(`| ${b.algorithmName} | ${b.inputSize} | ${b.queryCount} | ${b.speedup.toFixed(2)}× | ${(b.successRate * 100).toFixed(1)}% |`)
  }
  L.push('')
  L.push('## Sealed folds')
  L.push('')
  L.push('| Fold | Facets on | Root |')
  L.push('|---|---|---|')
  for (const [name, f] of folds) {
    const t = f as { computes: boolean; facets: readonly { on: boolean }[]; root: string }
    L.push(`| \`${name}\` | ${t.facets.filter((x) => x.on).length} / ${t.facets.length} | \`${t.root}\` |`)
  }
  L.push('')
  L.push('## Not claimed')
  L.push('')
  L.push('- **No certification grade.** Nothing external audited this; a self-awarded grade carries no information.')
  L.push('- **Not line coverage.** The figure above counts exported symbols NAMED by a test. Executing them requires an instrumented runtime this repository does not have.')
  L.push('- **Legacy toy KEM mock in `src/quantum` does not round-trip.** `encodeQuantumLattice` has no key generation (not ML-KEM, not FIPS 203). Real FIPS 203 (`ML-KEM-512/768/1024`), FIPS 204 (`ML-DSA-44/65/87`), FIPS 205 (`SLH-DSA-SHA2-128s/192s/256s`), and hybrid AEAD/dual-sign run natively on Node 26 / OpenSSL (`npm run verify:pqc`; not FIPS 140-3 lab-certified; browser Web Crypto PQC pending platform support).')
  L.push('- **Shor is slower than classical here** (0.15×–0.34×). Offered as a correctness result only.')
  L.push('')
  L.push('## Reproduce')
  L.push('')
  L.push('```bash')
  L.push('pnpm install --frozen-lockfile')
  L.push('npm run verify:all      # gates, executed suite, sealed folds')
  L.push('npm run manifest        # regenerate this file')
  L.push('```')
  L.push('')
  return L.join('\n')
}

/** Write the manifest. */
export function writeManifest(): void {
  const text = manifestMarkdown()
  writeFileSync(join(process.cwd(), MANIFEST), text)
  console.log(`wrote ${MANIFEST} — ${text.length} bytes, signature ${toUuid(text).slice(0, 8)}`)
}

/** Fail if the committed manifest has drifted from what computes. */
/**
 * EVERY GENERATED ARTEFACT MUST EQUAL ITS GENERATOR — the same contract, applied to the rest of them.
 *
 * `npm run gen dist` writes five files: README.md, hero.svg, public/icon.svg, public/site.webmanifest
 * and src/render/ui/tokens.css. README had readmeSignatureValid, the two SVGs had the svg sync, and
 * tokens.css got a drift check today. public/site.webmanifest had NOTHING: computedWebManifest writes
 * it, and no gate ever compared the committed copy to what that function emits. Hand-edit it, or
 * change the generator without regenerating, and nothing objects — the manifest a browser installs
 * the site from simply stops being the one the corpus computes.
 *
 * This is a CROSS-CHECK, not a self-assertion: the file is constrained by a predicate that lives in
 * another file, so neither can move without the other saying so. A fold that only checks itself
 * cannot notice it has become a stale copy of itself.
 */
export function webManifestDrift(): void {
  const rel = 'public/site.webmanifest'
  const p = join(process.cwd(), rel)
  const computed = computedWebManifest()
  const committed = existsSync(p) ? readFileSync(p, 'utf8') : ''
  const ok = computed.trimEnd() === committed.trimEnd()
  console.log(`${rel}: computed=${toUuid(computed).slice(0, 8)} committed=${toUuid(committed).slice(0, 8)} ${ok ? 'IN SYNC' : 'DRIFTED'}`)
  if (!ok) {
    const a = committed.trimEnd().split('\n'), b = computed.trimEnd().split('\n')
    for (let i = 0; i < Math.max(a.length, b.length) && i < 6; i++) {
      if (a[i] !== b[i]) console.log(`  :${i + 1} committed ${JSON.stringify(a[i] ?? '').slice(0, 80)} · generator ${JSON.stringify(b[i] ?? '').slice(0, 80)}`)
    }
    throw new Error(`${rel} has drifted from computedWebManifest — run \`npm run gen dist\``)
  }
}

export function manifestDrift(): void {
  const p = join(process.cwd(), MANIFEST)
  const computed = manifestMarkdown()
  const committed = existsSync(p) ? readFileSync(p, 'utf8') : ''
  const ok = computed === committed
  console.log(`${MANIFEST}: computed=${toUuid(computed).slice(0, 8)} committed=${toUuid(committed).slice(0, 8)} ${ok ? 'IN SYNC' : 'DRIFTED'}`)
  if (!ok) throw new Error(`${MANIFEST} has drifted — run \`npm run manifest\``)
  webManifestDrift() // one surface for "a generated artefact still equals its generator"
  readmeDrift()
}

/** THE README HAD THE CONTRACT AND NOT THE CALL.
 *
 * readmeSignatureValid() has existed in src/quantum/dist/readme to check that the committed README.md equals
 * the computed readmeMarkdown(). The comment at the top of this file says so — "the same contract
 * readmeSignatureValid() already applies to README.md" — and that was the only thing applying it: measured
 * 2026-09-27, the function is exported, re-exported through src/quantum/dist, referenced in two comments, and
 * called by nothing. Third instance of that shape this week: verify:release had seven steps and zero callers,
 * and verify:precedence was registered in package.json without being chained.
 *
 * The README had NOT drifted — committed and computed are byte-identical at 45,186 bytes, which is how an
 * audit for redundant content came back clean. That was luck rather than a mechanism, and a guarantee nobody
 * asks for is not a guarantee. The generated-artefact surface is this function, so the README joins it here:
 * MANIFEST.md, the web manifest, and README.md all answer the same question in one place.
 */
/** Anti-traitor gate: fail closed if README.md or HONESTY.md contradicts the Lean 4 proofs or verified repo state. */
export function assertReadmeMatchesLean(committed: string): void {
  const flat = committed.replace(/\s+/g, ' ')
  const bad: string[] = []
  if (/proves that involution for all 7|involution of all 7|What IS proved here — the involution of every problem/i.test(flat))
    bad.push('README.md claims an involution for all 7 Clay problems — contradicts cross.lean (poincare_is_an_inverse_pair_not_an_involution)')
  if (/σ\(s\) = 1 − s is an involution whose \*?unique fixed point is the critical line\*?/i.test(flat))
    bad.push('README.md claims sigma(s)=1-s fixes the critical line — contradicts riemann.lean (sigma_fixes_only_the_point_one_half)')
  if (/P and PSPACE are its fixed points/i.test(flat))
    bad.push('README.md claims PSPACE is a fixed point of p-vs-np.lean — p-vs-np.lean never mentions PSPACE')
  if (/unique animations for \d+ unique proofs|an animation without a proven theorem behind it cannot exist/i.test(flat))
    bad.push('README.md claims 764 unique proven animations — contradicts pending proofs and Lean-sealed registry count')
  if (/linear UUID stacking.{0,40}entangl|entanglement.{0,40}(?:with|via) linear UUID stacking/i.test(flat) && !/never faked|not faked|cannot/i.test(flat))
    bad.push('README.md claims linear UUID stacking implements quantum entanglement — qubits/entanglement live on 2^n tensor products or stabilizer tableaus')
  const clusterGatePath = join(process.cwd(), '.githooks/cluster-gate.mjs')
  if (existsSync(clusterGatePath)) {
    const cg = readFileSync(clusterGatePath, 'utf8')
    if (/\bfree qubits\b|\buuid qubit space\b/i.test(cg))
      bad.push('.githooks/cluster-gate.mjs fakes qubits by labeling classical UUID payload bits as "free qubits"')
  }
  const honestyPath = join(process.cwd(), 'HONESTY.md')
  if (existsSync(honestyPath)) {
    const h = readFileSync(honestyPath, 'utf8')
    if (/Quantum Algorithms \(Verified Working\)/.test(h) && /Grover: Does it find a marked element\? Unknown/i.test(h))
      bad.push('HONESTY.md contradicts itself on Shor/Grover working vs unimplemented')
    if (/No lake build verification|No actual deposit ID/i.test(h))
      bad.push('HONESTY.md claims Lean/Zenodo do not exist while Lean 4 files and .zenodo.json are present')
    if (/linear UUID stacking.{0,40}entangl/i.test(h) && !/never faked|not faked|cannot/i.test(h))
      bad.push('HONESTY.md asserts linear UUID stacking as entanglement')
  }
  if (bad.length) throw new Error(`readme/honesty anti-traitor check failed:\n  - ${bad.join('\n  - ')}`)
}

export function readmeDrift(): void {
  const path = join(process.cwd(), 'README.md')
  const onDisk = existsSync(path) ? readFileSync(path, 'utf8') : ''
  // THE RECEIPT IS SIGNED ONTO THE FOOT, NOT GENERATED INTO THE BODY. readmeMarkdown() imports nothing but src and
  // must stay that way — it is the reason the README is recomputable from source alone — so it cannot read the
  // receipt file, and `npm run receipt` appends the block after `npm run sync:readme` has written the body. The
  // comparison therefore reads the body WITHOUT that block; the block itself is not unchecked, because
  // verify:receipt recomputes it from the sealed witnesses and refuses a README whose foot does not carry it.
  const START = '<!-- quantum-receipt:start -->'
  const END = '<!-- quantum-receipt:end -->'
  const from = onDisk.indexOf(START)
  const to = onDisk.indexOf(END)
  const committed = from !== -1 && to > from ? `${onDisk.slice(0, from)}${onDisk.slice(to + END.length)}`.trimEnd() + '\n' : onDisk
  const computed = readmeMarkdown()
  const ok = committed === computed
  console.log(`README.md: computed=${toUuid(computed).slice(0, 8)} committed=${toUuid(committed).slice(0, 8)} ${ok ? 'IN SYNC' : 'DRIFTED'} (${computed.length} bytes)`)
  if (!ok) throw new Error('README.md has drifted from readmeMarkdown() — run `npm run sync:readme`; it is generated, not written. That entry exists because this message once said only "run the readme sync" and the sync had no npm entry at all: it is runSyncReadmeExit in src/pair/enforcement/ops, which took three files to find while this gate failed the commit without naming it')
  assertReadmeMatchesLean(committed)
  assertReadmeRepoLinksExist(committed)
  assertReadmeLicenceMatchesLicenseFile(committed)
  // NEVER DROP THE CLAY 1000-BIT REGISTER: the README documents the Clay register, so its thousand-bit case stays
  // in it, and stays decided.
  const thousand = /^\*\*Clay 1000-bit register\*\* — .*\(holds\)\.$/m.test(committed)
  console.log(`README.md: Clay 1000-bit register ${thousand ? 'documented and holding' : 'MISSING OR REFUTED'}`)
  if (!thousand) throw new Error('README.md must document the Clay 1000-bit register, decided (holds)')
  assertReadmeCountsStatedOnce(committed)
  assertReadmeStandardsChecked(committed)
}

/** A STANDARD IS NAMED ONLY WHERE IT IS CHECKED. Every standard the README names (FIPS, RFC, ISO/IEC, NIST SP, or an
 *  AES mode) must have a row in readmeStandardsConformance() whose check holds now — a name with no check behind it,
 *  or a check that fails, is a claim the tree does not keep. */
export function assertReadmeStandardsChecked(committed: string): void {
  const rows = readmeStandardsConformance()
  const holding = new Set(rows.filter((row) => row.holds).map((row) => row.standard))
  const failing = rows.filter((row) => !row.holds).map((row) => `${row.standard} ${row.clause}`)
  const named = [...new Set([...committed.matchAll(/\b(FIPS[ -]\d{3}(?:-\d)?|RFC ?\d{3,4}|ISO(?:\/IEC)?[ -]\d{3,5}(?:-\d+)*|IEC \d{4,5}(?:-\d+)*|SP 800-\d+[A-Z]?|AES-\d{3}-[A-Z]{2,4})\b/g)].map((m) => m[1]!.replace(/^(FIPS|RFC)[ -]?/, '$1 ')))]
  const unchecked = named.filter((name) => !holding.has(name))
  console.log(`README.md: ${named.length} standards named, ${rows.length} checks (${holding.size} standards holding)${unchecked.length ? ` — UNCHECKED: ${unchecked.join(', ')}` : ''}${failing.length ? ` — FAILING: ${failing.join('; ')}` : ''}`)
  if (unchecked.length || failing.length) throw new Error(`README.md names a standard no passing check in src keeps: ${[...unchecked, ...failing].join(', ')}`)
}

/** ONE COUNT, ONE PLACE. The abstract is spliced whole into other surfaces (publicationAbstract), so it stands alone;
 *  below it, each count the README reports has one home and is referred to, never retyped. This reads the counts
 *  from their sources and refuses a body (prose, not tables) that states one of them more than once. */
export function assertReadmeCountsStatedOnce(committed: string): void {
  const counts = [
    { name: 'registered theorems', value: THEOREM_ATOM_SEED.length },
    { name: 'theorems with an executable proof', value: THEOREM_ATOM_SEED.filter((atom) => atom.proofPending !== true).length },
    { name: 'Clay-domain kernel theorems', value: leanInvolutionCorpus().involutionTheorems },
    { name: 'Lean files', value: leanInvolutionCorpus().files },
    { name: 'theorem papers', value: theoremPagePaths().length },
  ]
  const body = committed.split('\n').slice(1).filter((line) => !line.startsWith('>') && !line.startsWith('|')).join('\n')
  // A COUNT IS A NUMBER WITH A MEANING, AND TWO MEANINGS MAY SHARE A VALUE. This matched the digits alone,
  // so when the ratchet ledger grew to 41 entries the sentence "41 ratchets" read as the Lean-file count
  // (41) retyped, and the gate refused a README in which nothing was retyped at all. A collision is luck,
  // not drift: an occurrence that names a DIFFERENT measured quantity is not this count being restated.
  // These are the README's own other tallies, each computed by the generator from its own source.
  //
  // 'statements' joined them on 2026-12-25, the third tally this list has had to learn. verify:movie-port gained
  // movie-port.contract, the decided-statement count went 103 → 104, and "104 statements are decided" collided with
  // the Clay-domain kernel theorems (104). Nothing was retyped and the commit was refused, exactly as with 41.
  //
  // THE LIST IS THE ROTTING SHAPE and it is left standing on purpose. Deriving the exclusion from `counts` — an
  // occurrence counts only when the word beside it is a word of that count's own name — removes the list and cannot
  // rot, but it also stops catching a bare retyped number with no noun after it, which this rule catches today.
  // That is a narrowing of a check, not a correction of one, so it is not taken here on a tally's account; it is
  // written down as the choice it is.
  const OTHER_TALLIES = ['ratchets', 'gates', 'statements']
  const labelled = `(?!\\*{0,2}\\s*(?:${OTHER_TALLIES.join('|')})\\b)`
  const repeated = counts.map((c) => ({ ...c, times: [...body.matchAll(new RegExp(`(?<![0-9.,#/\\w-])${c.value}(?![0-9.,%\\w-])${labelled}`, 'g'))].length })).filter((c) => c.times > 1)
  console.log(`README.md: ${counts.length} counts, ${repeated.length} stated more than once`)
  if (repeated.length) throw new Error(`README.md states a count more than once:\n  - ${repeated.map((c) => `${c.name} (${c.value}) × ${c.times}`).join('\n  - ')}`)
}

/** THE README'S LICENCE IS THE LICENSE FILE'S. The SPDX id is read back into the title Creative Commons gives the
 *  licence (CC-BY-NC-ND-4.0 → "Attribution-NonCommercial-NoDerivatives 4.0 International"), and that title must be
 *  the LICENSE file's first line; package.json must carry the same id, and the README must state it. */
export function assertReadmeLicenceMatchesLicenseFile(committed: string): void {
  const spdx = PUBLICATION_CREDIT.licence
  const terms: Record<string, string> = { BY: 'Attribution', NC: 'NonCommercial', ND: 'NoDerivatives', SA: 'ShareAlike' }
  const m = /^CC-((?:BY|NC|ND|SA)(?:-(?:BY|NC|ND|SA))*)-(\d+\.\d+)$/.exec(spdx)
  const title = m ? `${m[1]!.split('-').map((t) => terms[t]).join('-')} ${m[2]} International` : ''
  const licenseFile = existsSync(join(process.cwd(), 'LICENSE')) ? readFileSync(join(process.cwd(), 'LICENSE'), 'utf8').split('\n')[0]!.trim() : ''
  const pkg = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8')) as { license?: string }
  const bad = [
    ...(title && licenseFile === title ? [] : [`LICENSE begins "${licenseFile}", not "${title || spdx}"`]),
    ...(pkg.license === spdx ? [] : [`package.json license is ${pkg.license}, not ${spdx}`]),
    ...(committed.includes(`\`${spdx}\``) && committed.includes('](./LICENSE)') ? [] : [`README.md does not state ${spdx} and link LICENSE`]),
  ]
  console.log(`README.md: licence ${spdx} — LICENSE "${licenseFile}", package.json ${pkg.license}${bad.length ? ' — MISMATCH' : ' — one licence'}`)
  if (bad.length) throw new Error(`licence statements disagree:\n  - ${bad.join('\n  - ')}`)
}

/** A LINK INTO THIS REPOSITORY RESOLVES ONLY IF ITS FILE IS IN THE TREE. Ten README source links named .vue files
 *  that were never committed and answered 404 on GitHub; nothing checked them, because the README equalled its
 *  generator. This reads every SOURCE_REPO link and every relative link and refuses one whose path is absent. */
export function assertReadmeRepoLinksExist(committed: string): void {
  const targets = [...committed.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]!)
  const paths = targets.flatMap((t) => t.startsWith(`${SOURCE_REPO}/`) ? [t.slice(SOURCE_REPO.length + 1)] : /^\.?\//.test(t) && !t.startsWith('//') ? [t.replace(/^\.?\//, '')] : [])
    .map((t) => decodeURIComponent(t.replace(/[#?].*$/, '')))
  const missing = [...new Set(paths)].filter((t) => t && !existsSync(join(process.cwd(), t)))
  console.log(`README.md: ${new Set(paths).size} repository link(s), ${missing.length} absent`)
  if (missing.length) throw new Error(`README.md links to files that are not in the tree:\n  - ${missing.join('\n  - ')}`)
}

/**
 * THE COUNT RULE, PROVED ON BOTH SIDES. The rule reads digits, and two meanings may share a value: when the
 * ratchet ledger reached the same number as the Lean-file count, a README in which nothing was retyped was
 * refused. The label exclusion that fixes that could just as easily blind the rule altogether, so both
 * directions are measured here — a collision passes, a retype still refuses — and neither is taken on trust.
 */
export function runManifestSpecExit(): number {
  const lean = leanInvolutionCorpus().files
  const refuses = (body: string): boolean => {
    try {
      assertReadmeCountsStatedOnce(`# title\n${body}`)
      return false
    } catch {
      return true
    }
  }
  const cases: { name: string; pass: boolean }[] = [
    { name: 'a count stated once is accepted', pass: !refuses(`The corpus carries ${lean} Lean files.`) },
    { name: 'the same count retyped is refused', pass: refuses(`The corpus carries ${lean} Lean files, and ${lean} of them are checked.`) },
    { name: 'another tally sharing the value is not a retype', pass: !refuses(`The corpus carries ${lean} Lean files, measured by **${lean} ratchets**.`) },
    { name: 'a retype beside that tally is still refused', pass: refuses(`The corpus carries ${lean} Lean files, measured by **${lean} ratchets**, and ${lean} files are sealed.`) },
  ]
  for (const c of cases) console.log(`  ${c.pass ? '✓' : '✗'} ${c.name}`)
  const failed = cases.filter((c) => !c.pass).length
  console.log(`${failed ? '✗' : '✓'} manifest:spec — ${cases.length - failed}/${cases.length} case(s) hold`)
  return failed ? 1 : 0
}
