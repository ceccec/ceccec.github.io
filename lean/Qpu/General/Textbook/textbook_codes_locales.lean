import Qpu.General.Lattice.n

/-- a base locale beside the n locales translated into is n + 1 locales, |Option A| = |A| + 1. From Mathlib's `Fintype.card_option` and `Fintype.card_fin` (examples: codes-plan) -/
theorem textbook_codes_locales (n : Nat) : Fintype.card (Option (Fin n)) = n + 1 := by
  rw [Fintype.card_option, Fintype.card_fin]
