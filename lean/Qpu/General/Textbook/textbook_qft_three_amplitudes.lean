import Qpu.General.Lattice.n

/-- n outcomes of equal probability 1/n make the whole (the QFT on three qubits: 8 amplitudes of 12.50% each). From Mathlib's `Finset.sum_const`, `Finset.card_range`, `nsmul_eq_mul`, `mul_one_div_cancel` and `Nat.cast_ne_zero`, through the instance `FloorSemiring.instCharZero` (examples: algorithm-qft-3) -/
theorem textbook_qft_three_amplitudes (n : ℕ) (hn : n ≠ 0) : ∑ _i ∈ Finset.range n, (1 / (n : ℝ)) = 1 := by
  rw [Finset.sum_const, Finset.card_range, nsmul_eq_mul, mul_one_div_cancel (Nat.cast_ne_zero.mpr hn)]
