import Qpu.General.Lattice.n

/-- each of n plugins in or out gives 2^n configurations. From Mathlib's `Fintype.card_fun`, `Fintype.card_bool` and `Fintype.card_fin` -/
theorem textbook_plugin_combinations (n : Nat) : Fintype.card (Fin n → Bool) = 2 ^ n := by
  rw [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]
