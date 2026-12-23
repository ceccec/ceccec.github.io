
/-- helpers answered by a field option and by a validate function number the sum of both (5 + 9 = 14 Rails validation helpers). From Mathlib's `Fintype.card_sum` (examples: rails-validations-overview, rails-validations-helpers, rails-validations-options, rails-validations-conditional, rails-validations-strict, rails-validations-listing, rails-validations-custom, rails-validations-errors) -/
theorem textbook_validation_helpers (ByOption ByFunction : Type) [Fintype ByOption] [Fintype ByFunction] :
  Fintype.card (ByOption ⊕ ByFunction) = Fintype.card ByOption + Fintype.card ByFunction := Fintype.card_sum
