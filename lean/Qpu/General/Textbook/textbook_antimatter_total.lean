import Qpu.General.Lattice.n

/-- the n gap kinds less the n that have antimatter leave none without it: n − n = 0. From Mathlib's `tsub_self`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: repository-antimatter-total) -/
theorem textbook_antimatter_total (n : ℕ) : n - n = 0 := tsub_self n
