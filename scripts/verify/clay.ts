/**
 * THE CLAY CROSS, IN ONE MODULE. Three gates decided the Clay register and lived in three files:
 * clay-involutions.ts, clay-cross.ts and clay-datasets.ts. They are here now, each with its own law
 * and its own doc unchanged, because they decide one thing between them and a reader chasing the
 * Clay verdict should not have to find three files to see it.
 *
 * The three stay three FUNCTIONS, and npm keeps three entry points into them:
 *   verify:clay           assertClayInvolutions  the kernel's own symmetry per case, offline
 *   verify:clay-cross     assertClayCrossExit    the catalogue against cross.lean, offline
 *   verify:clay-datasets  assertClayDatasets     the formulas against public data, LIVE: it fetches
 *
 * They are not fused into one call, and that is deliberate rather than unfinished. The datasets gate
 * reaches the network, and a commit gate that reaches the network fails for reasons that are not the
 * code's. Merging the three calls would quietly put the network in front of every commit; merging the
 * three files costs nothing and loses nothing.
 */

import { clayInvolutionWitnesses, CLAY_CASES, type ClayInvolutionWitness } from '../../src/pair/formal/proofs/index.ts'
import { clayCasesCrossInLean } from '../../src/thunder/verify/testing/index.ts'
import { decided } from './status.ts'
import { ratchet, everyRatchet, decided } from './status.ts'
import { CLAY_DATASETS, clayCrossDiscovery, datasetUrls, rosettaRotation } from '../../src/thunder/verify/testing/index.ts'
import { DOUBLE_TORUS_PERSPECTIVES } from '../../src/water/double/index.ts'

/**
 * EVERY CLAY MILLENNIUM PROBLEM'S INVOLUTION IS DISCOVERED FROM THE KERNEL, NOT TAGGED BY HAND.
 *
 * clayInvolutionWitnesses() reads the verified corpus (leanVerificationIndex) and the kernel's own
 * `#print axioms` report, bonds each theorem to its Clay case by shared definitions (clayCasesOf,
 * measured not assigned), and rolls the result up per case: the bonded theorems, the union of the
 * axioms they rest on, any that are unmeasured, and any the kernel reports reaching Classical.choice
 * or sorryAx. `proved` is the self-inverse symmetry of the case — its INVOLUTION — machine-checked;
 * it is NOT the Clay solution: this corpus proves none of the seven, and the one prize ever awarded is Perelman's.
 *
 * This gate discovers that verdict and refuses to let it slip: all seven cases must carry at least one
 * bonded, measured theorem, on no axiom beyond Lean's three (propext, Quot.sound — decide needs none),
 * none reaching Classical.choice or sorryAx. The claim is read, never written: delete a proof or let
 * one reach Classical.choice and the gate falls.
 *
 * THE CONTROL THAT MUST FAIL: the same predicate, handed a witness whose credit reaches Classical.choice,
 * must report it unproved. If it does not, the predicate is broken and the gate refuses to run.
 */


const LEAN_AXIOMS = new Set(['propext', 'Classical.choice', 'Quot.sound'])
const FORBIDDEN = new Set(['Classical.choice', 'sorryAx'])

/** The involution is proved from a witness's own evidence: at least one bonded theorem, all measured, none forbidden,
 *  every axiom within Lean's three. Re-derived here from the exposed fields so the function's `proved` cannot drift from
 *  what it reports — and so the control below exercises the very rule the discovery uses. */
export function involutionProvedFrom(w: Pick<ClayInvolutionWitness, 'theorems' | 'axiomCredit' | 'unmeasured' | 'forbidden'>): boolean {
  return w.theorems.length > 0 && w.unmeasured.length === 0 && w.forbidden.length === 0 && w.axiomCredit.every((a) => LEAN_AXIOMS.has(a))
}

export function assertClayInvolutions(): void {
  // the control, first: a forbidden axiom must sink the verdict, or the gate is blind and will not run
  const control: Pick<ClayInvolutionWitness, 'theorems' | 'axiomCredit' | 'unmeasured' | 'forbidden'> = {
    theorems: [{ name: 'fake', qualified: 'Control.fake', slug: 'fake', axioms: ['Classical.choice'] }],
    axiomCredit: ['Classical.choice'],
    unmeasured: [],
    forbidden: ['Control.fake'],
  }
  if (involutionProvedFrom(control)) throw new Error('control passed: the proved-predicate does not reject Classical.choice — the gate is blind')

  const witnesses = clayInvolutionWitnesses()
  const found = new Set(witnesses.map((w) => w.case))
  const missing = CLAY_CASES.filter((c) => !found.has(c))
  if (missing.length) throw new Error(`no witness rolled up for: ${missing.join(', ')}`)

  const drift = witnesses.filter((w) => w.proved !== involutionProvedFrom(w)).map((w) => w.case)
  if (drift.length) throw new Error(`discovery's proved disagrees with its own evidence for: ${drift.join(', ')}`)

  const reach = witnesses.filter((w) => w.forbidden.length > 0)
  if (reach.length) throw new Error(`a bonded theorem reaches a forbidden axiom: ${reach.map((w) => `${w.case} (${w.forbidden.join(', ')})`).join('; ')}`)

  const unmeasured = witnesses.filter((w) => w.unmeasured.length > 0)
  if (unmeasured.length) throw new Error(`unmeasured bonded theorem(s): ${unmeasured.map((w) => `${w.case} (${w.unmeasured.join(', ')})`).join('; ')}`)

  const open = witnesses.filter((w) => !w.proved)
  if (open.length) throw new Error(`involution not machine-checked for: ${open.map((w) => `${w.case} (${w.theorems.length} bonded)`).join(', ')}`)

  for (const w of witnesses) {
    const kind = w.case === 'poincare' ? 'inverse pair proved (not involution, per cross.lean)' : 'involution proved'
    console.log(`  ${w.case.padEnd(14)} ${kind} · ${String(w.theorems.length).padStart(2)} theorems · credit: ${w.axiomCredit.join(', ') || 'none (decide)'}`)
  }
  console.log(`clay-involutions: ${witnesses.length}/7 Clay Millennium symmetries discovered from the kernel (6 involutions + 1 inverse pair), none reaching Classical.choice; every case verified, none unverified, and this corpus proves no Clay Millennium Prize Problem`)
}

/******************************************************************************/

/**
 * THE CLAY CROSS, MONITORED — every landing and every CI run re-decides it from cross.lean.
 *
 * clayCasesCrossInLean (src/thunder/verify/testing) reads src/pair/lean/proofs/cross.lean and decides, for each of the
 * seven Clay rows, that its map is defined there, that what this module computes about it (involution or not, its
 * σ-class) is a theorem there, and that the one law is applied to exactly the involution rows. This gate states each of
 * those as a decided proposition with its counterexamples, so a drift between the catalogue and the kernel stops the
 * landing instead of reaching the README, which prints the same verdict.
 */

export function assertClayCrossExit(root: string = process.cwd()): number {
  const cross = clayCasesCrossInLean(root.replace(/\/$/, ''))
  if (cross.source === 'absent') throw new Error('clay-cross: ABSENT — cross.lean is not readable here, so nothing about the Clay cross is decided')
  const off = cross.facets.filter((f) => !f.on)
  console.log(decided('clay-cross.false-facets', off.length, { evidence: () => off.map((f) => f.facet) }))
  for (const row of cross.clusters) console.log(`  ${row.clay.padEnd(13)} ${row.map.padEnd(11)} ${row.kind.padEnd(10)} ${row.sigmaClass.padEnd(16)} law ${row.lawHeard ? 'applied' : 'not applied'}`)
  console.log(`clay-cross: ${cross.statement}`)
  return 0
}

/******************************************************************************/

/**
 * THE CLAY CROSS, TESTED ON THE PUBLIC DATA THAT CAN REFUTE IT. Every formula from the Clay solutions (the seven and the
 * direct extensions) is crossed with every double-torus perspective and with a keyless public dataset — Odlyzko's zeros,
 * LMFDB's curves, OEIS b-files — read by byte range and judged in the fold (thunder/verify/testing · clayCrossDiscovery):
 * held, refuted, or unchecked with the reason. A dataset that could not be fetched is UNCHECKED and refuses — this is a
 * LIVE surface (it reaches the network), so the stream reports it and release-cut gates the tag on it; a land is not
 * blocked by a registry. Two coverages only fall: formulas without a refuting dataset, perspectives no formula reaches.
 */

const UA = 'ceccec-double-torus verify (keyless, read-only)'
async function sample(url: string): Promise<string | null> {
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, Range: 'bytes=0-60000' }, signal: AbortSignal.timeout(20_000) })
    if (!r.ok) return null
    const text = await r.text()
    // A RANGED READ ENDS MID-LINE BY CONSTRUCTION. On 2026-10-03 the cut fell inside '3217…' in A002496 and the gate read 3217 as a term —
    // a refutation the dataset never made. The partial last line of a 206 response is not a term and is dropped.
    return r.status === 206 ? text.slice(0, text.lastIndexOf('\n') + 1) : text
  } catch { return null }
}

export async function assertClayDatasets(): Promise<void> {
  const fetched: Record<string, string | null> = {}
  for (const d of CLAY_DATASETS) for (const url of datasetUrls(d)) fetched[url] = await sample(url)
  everyRatchet(() => {
    const d = clayCrossDiscovery(fetched)
    const rot = rosettaRotation()
    console.log(`  ${rot.computes ? '✓' : '✗'} ${rot.statement}`)
    for (const r of d.rows) console.log(`  ${r.verdict.state === 'held' ? '✓' : r.verdict.state === 'refuted' ? '✗' : '·'} ${r.id}${r.clay ? ` [Clay ${r.clay} · ${r.rigor}]` : ''} · ${r.perspectives.length} perspective(s)${r.dataset ? ` · ${r.dataset}` : ''} — ${r.verdict.detail.slice(0, 120)}`)
    for (const f of d.facets) console.log(`  ${f.on ? '✓' : '✗'} ${f.facet}`)
    const noDataset = d.rows.filter((r) => r.verdict.state === 'unchecked' && !r.dataset)
    const notFetched = d.rows.filter((r) => r.verdict.state === 'unchecked' && r.dataset)
    const unreached = DOUBLE_TORUS_PERSPECTIVES.filter((p) => !d.rows.some((r) => r.perspectives.includes(p.id)))
    const noPerspective = d.rows.filter((r) => r.perspectives.length === 0)
    console.log(ratchet('clay.formulas-without-dataset', noDataset.length, { law: 'a formula no public dataset can refute is tested by nothing — the count falls when a refuting dataset is found', evidence: () => noDataset.map((r) => `${r.id} — ${r.verdict.detail}`) }))
    console.log(decided('clay.perspectives-unreached', unreached.length, { law: 'cross developed in ALL perspectives: a perspective no formula reaches is a face of the carrier the Clay formulas do not touch yet', evidence: () => unreached.map((p) => p.id) }))
    const overclaims = d.rows.filter((r) => r.tag === 'overclaim')
    console.log(decided('clay.overclaims', overclaims.length, { law: 'a lead that does not cross after every effort to involute it is read by the honesty formulas: a solution or physical-FTL claim in its statement is a lie or a manipulation, tagged, never left open', evidence: () => overclaims.map((r) => `${r.id} — ${r.overclaims} claim(s): ${r.effort}`) }))
    for (const r of d.rows.filter((x) => x.tag === 'open')) console.log(`  open  ${r.id} — ${r.effort.slice(0, 140)}`)
    console.log(decided('clay.formulas-without-perspective', noPerspective.length, { law: 'every formula is seen from at least one perspective', evidence: () => noPerspective.map((r) => r.id) }))
    console.log(`  ${d.statement}`)
    if (notFetched.length) throw new Error(`${notFetched.length} dataset(s) could not be fetched — UNCHECKED, not green: ${notFetched.map((r) => r.dataset).join(', ')}`)
    if (!d.computes) throw new Error(`the Clay cross does not hold: ${d.facets.filter((f) => !f.on).map((f) => f.facet.slice(0, 100)).join(' · ')}`)
  })
}
