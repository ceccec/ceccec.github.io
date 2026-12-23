import Qpu.General.Textbook.textbook_double_entry

/-- the contrapositive of textbook_double_entry (examples: stripe-ledger, compete-economics, verify-radar) -/
@[reflection] theorem textbook_double_entry_contrapositive (debits credits : Nat) : ¬ (debits - credits = 0 ∧ credits - debits = 0) → ¬ ((debits = credits)) := fun hc hh => hc (textbook_double_entry debits credits hh)
