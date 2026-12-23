import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_penalty_balanced

/-- the contrapositive of textbook_penalty_balanced (examples: repository-penalty) -/
@[reflection] theorem textbook_penalty_balanced_contrapositive (d c : Nat) : ¬ (d - c = 0) → ¬ ((d = c)) := fun hc hh => hc (textbook_penalty_balanced d c hh)
