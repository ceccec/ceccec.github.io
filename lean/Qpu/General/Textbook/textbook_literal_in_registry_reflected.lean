import Qpu.General.Textbook.textbook_literal_in_registry

/-- textbook_literal_in_registry reflected by its shape (examples: none yet) -/
@[reflection] theorem textbook_literal_in_registry_reflected {α : Type*} [DecidableEq α] (literals registry : Finset α) : (literals.card) = ((literals \ registry).card + (literals ∩ registry).card) := Eq.symm (textbook_literal_in_registry literals registry)
