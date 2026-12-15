/**
 * EVERY CLAY MILLENNIUM PROBLEM'S INVOLUTION IS DISCOVERED FROM THE KERNEL, NOT TAGGED BY HAND.
 *
 * clayInvolutionWitnesses() reads the verified corpus (leanVerificationIndex) and the kernel's own
 * `#print axioms` report, bonds each theorem to its Clay case by shared definitions (clayCasesOf,
 * measured not assigned), and rolls the result up per case: the bonded theorems, the union of the
 * axioms they rest on, any that are unmeasured, and any the kernel reports reaching Classical.choice
 * or sorryAx. `proved` is the self-inverse symmetry of the case — its INVOLUTION — machine-checked;
 * it is NOT the Clay solution, which stays open for all seven (Poincaré's conjecture is Perelman's).
 *
 * This gate discovers that verdict and refuses to let it slip: all seven cases must carry at least one
 * bonded, measured theorem, on no axiom beyond Lean's three (propext, Quot.sound — decide needs none),
 * none reaching Classical.choice or sorryAx. The claim is read, never written: delete a proof or let
 * one reach Classical.choice and the gate falls.
 *
 * THE CONTROL THAT MUST FAIL: the same predicate, handed a witness whose credit reaches Classical.choice,
 * must report it unproved. If it does not, the predicate is broken and the gate refuses to run.
 */

import { clayInvolutionWitnesses, CLAY_CASES, type ClayInvolutionWitness } from '../../src/pair/formal/proofs/index.ts'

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
  console.log(`clay-involutions: ${witnesses.length}/7 Clay Millennium symmetries discovered from the kernel (6 involutions + 1 inverse pair), none reaching Classical.choice — the solutions stay open`)
}
