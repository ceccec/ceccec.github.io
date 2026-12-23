import Qpu.General.Textbook.textbook_validation_helpers

/-- textbook_validation_helpers reflected by its shape (examples: rails-validations-overview, rails-validations-helpers, rails-validations-options, rails-validations-conditional, rails-validations-strict, rails-validations-listing, rails-validations-custom, rails-validations-errors) -/
@[reflection] theorem textbook_validation_helpers_reflected (ByOption ByFunction : Type) [Fintype ByOption] [Fintype ByFunction] : (Fintype.card ByOption + Fintype.card ByFunction) = (Fintype.card (ByOption ⊕ ByFunction)) := Eq.symm (textbook_validation_helpers ByOption ByFunction)
