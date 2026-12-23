import Qpu.General.Lattice.n

/-- concatenating a code of length n₁ with one of length n₂ encodes each of the n₁ outer positions into n₂, a length of n₁ · n₂ (the Steane code with itself: 7 · 7 = 49). From Mathlib's `Fintype.card_prod` and `Fintype.card_fin` (examples: ftqc-all) -/
theorem textbook_concatenated_code (n₁ n₂ : Nat) : Fintype.card (Fin n₁ × Fin n₂) = n₁ * n₂ := by
  simp only [Fintype.card_prod, Fintype.card_fin]
