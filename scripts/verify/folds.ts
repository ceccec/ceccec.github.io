/**
 * EVERY FOLD THAT DECLARES COMPUTED LIMITS, DISCOVERED — no list, no names, no exceptions.
 *
 * This file used to hold twenty-seven hand-typed entries: eleven from its first author and sixteen I added
 * after discovering that ZERO of my seventeen converted folds was executed by any gate. Both blocks were the
 * same defect. A fold was enforced only if somebody remembered to name it here, and the measurement that
 * exposed the problem — nobody had remembered — was equally true of the fix.
 *
 * The set that must not regress is DERIVABLE and needs no judgement: a fold declares `computedLimits(` when
 * its limits are type-checked and folded into its verdict. That is exactly the population whose limits can
 * go off, so that is exactly the population worth running on every commit. Discovered from source by
 * corpusFiles (parsed once, shared with every other gate), then resolved through the generated MODULES
 * index — which exists because the corpus's extensionless directory imports only resolve through a bundler.
 *
 * WHY NOT verify:every-fold. That sweep runs all 149 modules, one process each, and takes 331 SECONDS —
 * measured, not estimated. It is the census; this is the gate. Same discovery principle, different cadence,
 * and neither carries a name that a human typed.
 *
 * If a fold stops declaring computed limits it leaves this gate silently — which is correct, because it has
 * nothing left to regress — and the scope ratchet is what notices the conversion going backwards.
 */
import { THEOREM_ATOM_SEED } from '../../src/4/6/index.ts'
import { corpusFiles } from './corpus.ts'
import { MODULES } from './module-index.ts'
import { everyRatchet, decided, ratchet } from './status.ts'

/** Fold names that declare computed limits, read from source. No list is maintained anywhere. */
export function foldsWithComputedLimits(root: string = process.cwd()): Map<string, string> {
  const found = new Map<string, string>()
  for (const file of corpusFiles(root)) {
    if (!file.text.includes('computedLimits(')) continue
    // walk backwards from each declaration to the exported function that contains it
    for (const m of file.text.matchAll(/const limits = computedLimits\(/g)) {
      const before = file.text.slice(0, m.index)
      const fn = [...before.matchAll(/^export function ([a-zA-Z0-9_]+)/gm)].pop()
      if (fn) found.set(fn[1]!, file.rel)
    }
  }
  return found
}

/** A fold's own verdict, whatever it spells it — 21 spellings exist in this corpus — and the limits it declares. */
function verdictOf(result: Record<string, unknown>): { verdict: boolean | undefined; off: { facet: string; on: boolean }[] } {
  const limits = (result.limits ?? []) as { facet: string; on: boolean }[]
  return {
    verdict: ['computes', 'holds', 'nests', 'researched', 'folds', 'proven'].map((k) => result[k]).find((v) => typeof v === 'boolean') as boolean | undefined,
    off: limits.filter((l) => !l.on),
  }
}

/** EVERY REGISTERED THEOREM'S PROOF IS RUN, NOT ONLY THE FOLDS THAT DECLARE LIMITS.
 *
 *  The registry names an executable proof for each of its theorems (`home` · `provedBy`), and the gate above
 *  runs the 29 folds that declare computed limits. Measured, the two populations barely meet: of the proofs the
 *  registry names, a dozen report a FALSE verdict when run, and no gate decided that. The movie's witness
 *  writer skips a proof whose verdict is false (`if (!res.ok) continue`), so the theorem quietly fell back to a
 *  family template and the picture it drew asserted what its own proof had just denied — the open
 *  movie.theorems-drawn-from-a-template count absorbed it with no name and no evidence.
 *
 *  So the registry's proofs are their own population, with the same two treatments and the same asymmetry as
 *  above: a LIMIT off is a hard failure, a false verdict is a measured failure that may only fall. A proof that
 *  takes a required argument cannot be run context-free here and is counted, not guessed at: the registry names
 *  the fold, never its arguments, and inventing one would be the gate asserting what the registry does not. */
function theRegistrysProofs(): void {
  {
    const byName = new Map<string, () => unknown>()
    const arity = new Map<string, number>()
    for (const [, ns] of MODULES) {
      for (const [name, value] of Object.entries(ns)) {
        if (typeof value !== 'function') continue
        if (!byName.has(name)) arity.set(name, (value as { length: number }).length)
        if ((value as { length: number }).length === 0) byName.set(name, value as () => unknown)
      }
    }
    const proofs = [...new Set(THEOREM_ATOM_SEED.map((row) => row.provedBy))]
    const theoremsOf = (proof: string) => THEOREM_ATOM_SEED.filter((row) => row.provedBy === proof).map((row) => row.theorem)
    const limitsOff: string[] = []
    const falseVerdicts: string[] = []
    const needArgument: string[] = []
    const unreachable: string[] = []
    const threw: string[] = []
    let ran = 0
    for (const proof of proofs) {
      const fn = byName.get(proof)
      if (!fn) {
        if ((arity.get(proof) ?? 0) > 0) needArgument.push(`${proof} takes ${arity.get(proof)} required argument(s) — proves ${theoremsOf(proof).length}: ${theoremsOf(proof)[0]}`)
        else unreachable.push(`${proof} is not reachable through MODULES — proves ${theoremsOf(proof).length}: ${theoremsOf(proof)[0]}`)
        continue
      }
      let result: Record<string, unknown>
      try { result = fn() as Record<string, unknown> } catch (error) { threw.push(`${proof} threw: ${(error as Error).message.slice(0, 80)}`); continue }
      if (!result || typeof result !== 'object') continue
      ran += 1
      const { verdict, off } = verdictOf(result)
      if (off.length) limitsOff.push(`${proof}: ${off.length} limit(s) OFF — ${off[0]!.facet.slice(0, 70)}`)
      else if (verdict === false) for (const theorem of theoremsOf(proof)) falseVerdicts.push(`${theorem} — its proof ${proof} reports a false verdict`)
    }
    console.log(`the registry's proofs: ${proofs.length} named, ${ran} run`)
    for (const b of [...limitsOff, ...threw]) console.log(`  ✗ ${b}`)
    // THE STANDING FAILURES ARE NAMED ON EVERY RUN, not only when the floor breaks: a count alone sends the
    // next reader back through 539 proofs to find out which six it is, and the gate already knows.
    for (const line of [...falseVerdicts, ...needArgument, ...unreachable]) console.log(`  · ${line}`)
    if (limitsOff.length) throw new Error(`${limitsOff.length} proof(s) with a limit OFF — a fold exceeding its own stated scope is never ratcheted`)
    if (threw.length) throw new Error(`${threw.length} proof(s) threw when run with no argument`)
    console.log(`  ${ratchet('theorems.proof-denies-the-theorem', falseVerdicts.length, { evidence: () => falseVerdicts, law: 'a registered theorem whose own proof reports a false verdict is asserted by the registry and denied by its proof, and the movie then draws it from a family template as though it held' })}`)
    console.log(`  ${ratchet('theorems.proof-needs-an-argument', needArgument.length, { evidence: () => needArgument, law: 'a proof the registry names but cannot be run as named is a proof no gate decides' })}`)
    console.log(`  ${ratchet('theorems.proof-unreachable', unreachable.length, { evidence: () => unreachable, law: 'a proof the generated module index cannot resolve is a proof no gate reaches' })}`)
  }
}

export function assertFolds(): void {
  everyRatchet(() => {
    const wanted = foldsWithComputedLimits()
    const byName = new Map<string, () => unknown>()
    for (const [, ns] of MODULES) {
      for (const [name, value] of Object.entries(ns)) {
        if (typeof value === 'function' && (value as { length: number }).length === 0 && wanted.has(name)) {
          byName.set(name, value as () => unknown)
        }
      }
    }

    const missing = [...wanted.keys()].filter((n) => !byName.has(n))
    // TWO FAILURES, TWO TREATMENTS — and conflating them was blocking honest conversions.
    //
    // A LIMIT going off means the fold exceeded the scope it states. That is what limits are for and it is a
    // hard failure: it must never happen, so it is never ratcheted.
    //
    // A FALSE VERDICT is different. A fold correctly reporting a real, measured failure is a fold WORKING —
    // theRosettaReconfiguresVitepress reports that search covers 784 registry rows and the index does not, a
    // genuine content gap it is right to surface. Requiring verdict === true meant converting such a fold
    // would turn the build red for a defect that predates the conversion, so the honest ones stayed narrated
    // to keep the gate green. That is the gate shaping the corpus instead of measuring it.
    //
    // So false verdicts are RATCHETED: they can never increase, they fall as they are fixed, and the number
    // is recorded rather than typed. Same asymmetry as every other floor here.
    const bad: string[] = []
    const falseVerdicts: string[] = []
    let ran = 0
    for (const [name, fn] of byName) {
      let result: Record<string, unknown>
      try { result = fn() as Record<string, unknown> } catch (error) { bad.push(`${name} threw: ${(error as Error).message.slice(0, 80)}`); continue }
      ran += 1
      const { verdict, off } = verdictOf(result)
      if (off.length) bad.push(`${name}: ${off.length} limit(s) OFF — ${off[0]!.facet.slice(0, 70)}`)
      else if (verdict === false) falseVerdicts.push(name)
    }

    console.log(`folds declaring computed limits: ${wanted.size} discovered, ${ran} executed`)
    if (missing.length) console.log(`  not reachable through MODULES: ${missing.join(', ')}`)
    for (const b of bad) console.log(`  ✗ ${b}`)
    if (bad.length) throw new Error(`${bad.length} fold(s) with a limit OFF — a fold exceeding its own stated scope is never ratcheted`)
    if (falseVerdicts.length) console.log(`  standing measured failures (ratcheted, not errors): ${falseVerdicts.join(', ')}`)
    console.log(`  ${decided('folds.false-verdicts', falseVerdicts.length, { evidence: () => falseVerdicts.map((f) => `false verdict: ${f}`) })}`)
    theRegistrysProofs()
    console.log('ALL LIMITS HOLD')
  })
}
