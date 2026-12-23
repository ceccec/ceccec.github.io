
/-- a component with a single possible value, the public recomputable referer, adds no states: the secret paired with it has the secret's cardinality (2^256 for 32 bytes, 0 extra bits). From Mathlib's `Fintype.card_prod`, `Fintype.card_unit` and `mul_one` (examples: seal-referer) -/
theorem textbook_referer_binds_not_entropy (α : Type) [Fintype α] : Fintype.card (α × Unit) = Fintype.card α := by
  rw [Fintype.card_prod, Fintype.card_unit, mul_one]
