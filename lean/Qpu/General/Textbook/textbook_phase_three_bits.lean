import Qpu.General.Lattice.n

/-- n bits hold 2^n values, so a phase j/2^n with j < 2^n is one of them and read exactly (θ = 1/4 = 2/2³ among the eight of three bits). From Mathlib's `Fintype.card_fun`, `Fintype.card_bool` and `Fintype.card_fin` (examples: algorithm-phase-estimation) -/
theorem textbook_phase_three_bits (n : ℕ) : Fintype.card (Fin n → Bool) = 2 ^ n := by
  rw [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]
