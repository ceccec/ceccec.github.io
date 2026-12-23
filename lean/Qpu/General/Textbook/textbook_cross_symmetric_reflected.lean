import Qpu.General.Textbook.textbook_cross_symmetric

/-- textbook_cross_symmetric reflected by its shape (examples: textbook-cross) -/
@[reflection] theorem textbook_cross_symmetric_reflected {α : Type*} [DecidableEq α] (s t : Finset α) : (t ∩ s) = (s ∩ t) := Eq.symm (textbook_cross_symmetric s t)
