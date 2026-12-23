import Qpu.General.Textbook.textbook_cannot_binds

/-- textbook_cannot_binds reflected by its shape -/
@[reflection] theorem textbook_cannot_binds_reflected {α : Type} [BooleanAlgebra α] (can cannot : α) (h : cannot = ⊤) : (⊥) = (can ⊓ cannotᶜ) := Eq.symm (textbook_cannot_binds can cannot h)
