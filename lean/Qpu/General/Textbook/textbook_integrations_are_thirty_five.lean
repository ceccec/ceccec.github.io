import Qpu.General.Sha3.b

/-- a keyed integrations and b open ones make a + b, the cardinality of a disjoint union. From Mathlib's `Fintype.card_sum` and `Fintype.card_fin` (examples: extend-in-request) -/
theorem textbook_integrations_are_thirty_five (a b : ℕ) : Fintype.card (Fin a ⊕ Fin b) = a + b := by
  rw [Fintype.card_sum, Fintype.card_fin, Fintype.card_fin]
