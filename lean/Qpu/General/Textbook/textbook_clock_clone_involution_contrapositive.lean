import Qpu.General.Textbook.textbook_clock_clone_involution

/-- the contrapositive of textbook_clock_clone_involution (examples: clay-reflection) -/
@[reflection] theorem textbook_clock_clone_involution_contrapositive (d x : Nat) : ¬ (d - (d - x) = x ∧ (d - x) + x = d ∧ d - 0 = d ∧ d - d = 0) → ¬ ((x ≤ d)) := fun hc hh => hc (textbook_clock_clone_involution d x hh)
