import Qpu.General.Lattice.n

/-- n equal amplitudes 1/√n have squares 1/n summing to one (a qubit under a Hadamard: two amplitudes 1/√2, one half each). From Mathlib's `Finset.sum_const`, `Finset.card_range`, `nsmul_eq_mul`, `div_pow`, `one_pow`, `Real.sq_sqrt`, `Nat.cast_nonneg`, `mul_one_div_cancel` and `Nat.cast_ne_zero`, through the instances `Real.instIsOrderedRing` and `FloorSemiring.instCharZero` (examples: circuit-hadamard-amplitudes) -/
theorem textbook_hadamard_amplitudes (n : ℕ) (hn : n ≠ 0) : ∑ _i ∈ Finset.range n, (1 / Real.sqrt n) ^ 2 = 1 := by
  rw [Finset.sum_const, Finset.card_range, nsmul_eq_mul, div_pow, one_pow, Real.sq_sqrt (Nat.cast_nonneg n), mul_one_div_cancel (Nat.cast_ne_zero.mpr hn)]
