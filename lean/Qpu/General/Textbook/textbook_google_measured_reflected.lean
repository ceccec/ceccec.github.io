import Qpu.General.Textbook.textbook_google_measured

/-- textbook_google_measured reflected by its shape (examples: google-measured) -/
@[reflection] theorem textbook_google_measured_reflected {Call : Type} [DecidableEq Call] (calls refused : Finset Call) (h : refused ⊆ calls) : (calls.card - refused.card) = ((calls \ refused).card) := Eq.symm (textbook_google_measured calls refused h)
