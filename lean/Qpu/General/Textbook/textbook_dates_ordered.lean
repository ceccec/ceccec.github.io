import Qpu.General.Sha3.b

/-- what is published precedes what is modified; what begins precedes what ends (examples: textbook-dates-ordered) -/
theorem textbook_dates_ordered (a b : Nat) (h : a ≤ b) : a ≤ b := h
