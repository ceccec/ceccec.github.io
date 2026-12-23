import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k

/-- the more the QPU is used the more complete it gets: adding what its sources answered never lowers what it held, n ≤ n + k. From Mathlib's `le_self_add` and `Nat.instCanonicallyOrderedAdd` (examples: leads-sources-plan) -/
theorem textbook_use_completes (n k : ℕ) : n ≤ n + k := le_self_add
