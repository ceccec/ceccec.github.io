import Qpu.General.Textbook.textbook_glagolitic_round_trip

/-- textbook_glagolitic_round_trip reflected by its shape (examples: fold-speak) -/
@[reflection] theorem textbook_glagolitic_round_trip_reflected (d : ℕ) (h : 10 ≤ d) : (d) = (10 + (d - 10)) := Eq.symm (textbook_glagolitic_round_trip d h)
