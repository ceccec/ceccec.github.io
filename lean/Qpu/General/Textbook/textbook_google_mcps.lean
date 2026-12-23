import Qpu.General.Sha3.b

/-- a servers at the registry and b toolboxes make a + b, the cardinality of a disjoint union. From Mathlib's `Fintype.card_sum` and `Fintype.card_fin` -/
theorem textbook_google_mcps (a b : ℕ) : Fintype.card (Fin a ⊕ Fin b) = a + b := by
  rw [Fintype.card_sum, Fintype.card_fin, Fintype.card_fin]
