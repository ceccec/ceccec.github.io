import Qpu.General.Textbook.textbook_context_balanced

/-- the contrapositive of textbook_context_balanced (examples: extend-out-balanced) -/
@[reflection] theorem textbook_context_balanced_contrapositive (full kept : Nat) : ¬ (full - kept + kept = full) → ¬ ((kept ≤ full)) := fun hc hh => hc (textbook_context_balanced full kept hh)
