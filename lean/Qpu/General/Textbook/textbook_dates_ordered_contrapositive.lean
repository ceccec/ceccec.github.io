import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_dates_ordered

/-- the contrapositive of textbook_dates_ordered (examples: textbook-dates-ordered) -/
@[reflection] theorem textbook_dates_ordered_contrapositive (a b : Nat) : ¬ (a ≤ b) → ¬ ((a ≤ b)) := fun hc hh => hc (textbook_dates_ordered a b hh)
