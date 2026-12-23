import Qpu.General.Textbook.textbook_acme_resources_five

/-- textbook_acme_resources_five reflected by its shape (examples: none yet) -/
@[reflection] theorem textbook_acme_resources_five_reflected {α : Type*} [DecidableEq α] (needed directory : Finset α) : (needed ⊆ directory) ↔ (needed \ directory = ∅) := Iff.symm (textbook_acme_resources_five needed directory)
