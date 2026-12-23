/**
 * THE ALGEBRA OF A CLAIM IS LEAN'S, READ LIVE — NOT A COPY KEPT BESIDE IT.
 *
 * prior-art.ts counts the seed rows whose claim lives only in prose, because cross-formulation is done on
 * symbols: a row with no symbols cannot be matched to another field's identity. Its law is explicit that the
 * floor falls as rows are GIVEN the form that makes them comparable, and that it is never a demand to invent
 * one.
 *
 * The author's rule of 2026-12-23: for mathematics the first source is Lean, with no free variation. So the
 * form is not written into the row. LEAN_SEALED_REGISTRY already maps a row's own prose title to the Lean
 * theorems that decide it, and each of those theorems carries the proposition the kernel checked. That
 * proposition IS the algebraic statement of the claim, already machine-checked, already symbols.
 *
 * Copying it into src/4/6 would put a second, hand-maintained copy of a Lean statement in a digit folder,
 * where nothing would hold it to the source once Lean changed. Resolving it at measure time cannot drift: if
 * the Lean theorem changes, so does the row's algebra, in the same breath.
 *
 * A row this resolves is no longer stated ONLY in prose, which is exactly what the floor counts, so it falls
 * by the law as written and not by relaxing it. The resolved text is printed as evidence, so every fall can
 * be read back to the theorem it came from.
 */

import { algebraFromRegistry, LEAN_SEALED_REGISTRY, leanPageRows } from '../../src/pair/formal/proofs/index.ts'
import { THEOREM_ATOM_SEED } from '../../src/4/6/index.ts'
import { everyRatchet, ratchet } from './status.ts'

export type SeedRow = { readonly theorem: string; readonly states?: string; readonly provedBy?: string; readonly algebraicStatement?: string }

export type Resolved = {
  readonly theorem: string
  /** The Lean theorem names the registry says decide this row's title. */
  readonly names: readonly string[]
  /** Their propositions, as the kernel checked them — the algebraic statement, verbatim. */
  readonly propositions: readonly string[]
}

/** Lean's own statement for a row's title, or null when no sealed theorem decides it. */
export function algebraFromLean(root: string, title: string): Resolved | null {
  const found = algebraFromRegistry(root, title)
  return found ? { theorem: title, ...found } : null
}

/** Every seed row that carries no algebra of its own AND no Lean theorem that states it. */
export function rowsWithNoAlgebraAnywhere(root: string): { readonly mute: readonly string[]; readonly resolved: readonly Resolved[] } {
  const rows = THEOREM_ATOM_SEED as readonly SeedRow[]
  const byName = new Map(leanPageRows(root).map((r) => [r.name, r.proposition]))
  const registry = new Map(LEAN_SEALED_REGISTRY.map((r) => [r.theorem, r.theorems]))
  const mute: string[] = []
  const resolved: Resolved[] = []
  for (const row of rows) {
    if (row.algebraicStatement && row.algebraicStatement.trim() !== '') continue
    const names = registry.get(row.theorem) ?? []
    const propositions = names.map((n) => byName.get(n)).filter((p): p is string => typeof p === 'string' && p.trim() !== '')
    if (propositions.length) resolved.push({ theorem: row.theorem, names, propositions })
    else mute.push(row.theorem)
  }
  return { mute, resolved }
}

export function assertAlgebraResolves(root: string = process.cwd()): void {
  const { mute, resolved } = rowsWithNoAlgebraAnywhere(root)
  console.log(`algebra: ${resolved.length} row(s) take their statement from a sealed Lean theorem · ${mute.length} carry none anywhere`)
  for (const r of resolved.slice(0, 3)) {
    console.log(`  ${r.theorem.slice(0, 54)} ← ${r.names[0]}: ${r.propositions[0]!.replace(/\s+/g, ' ').slice(0, 70)}`)
  }
  everyRatchet(() => {
    console.log(
      ratchet('algebra.rows-no-source-states', mute.length, {
        evidence: () => mute,
        law: 'a claim stated only in prose cannot be matched against another domain, and the form that makes it comparable is never invented here: it is read from the Lean theorem the registry says decides it, so this floor falls only when a source states the claim in symbols',
      }),
    )
  })
}
