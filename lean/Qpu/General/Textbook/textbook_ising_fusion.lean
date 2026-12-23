import Qpu.General.Lattice.n

/-- n spins of two states have 2^n configurations, the annealer's state space (2⁶ = 64, 2¹³ = 8192). From Mathlib's `Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_fin` (examples: clay-register) -/
theorem textbook_ising_fusion (n : Nat) : Fintype.card (Fin n → Bool) = 2 ^ n := by
  rw [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]
