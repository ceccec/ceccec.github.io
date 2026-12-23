import Qpu.General.Lattice.n

/-- one more occurrence of a violation costs one more unit, never a multiplier: (n + 1) · u = n · u + u. From Mathlib's `add_one_mul`, `Distrib.rightDistribClass` (examples: repository-penalty-proportional) -/
theorem textbook_penalty_proportional (n u : Nat) : (n + 1) * u = n * u + u := add_one_mul n u
