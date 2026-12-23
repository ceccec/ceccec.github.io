import Qpu.General.Textbook.textbook_error_remedies

/-- the contrapositive of textbook_error_remedies (examples: audit-remedies) -/
@[reflection] theorem textbook_error_remedies_contrapositive (e r : Nat) : ¬ (e - r + r = e) → ¬ ((r ≤ e)) := fun hc hh => hc (textbook_error_remedies e r hh)
