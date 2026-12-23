import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_compete_knows

/-- the contrapositive of textbook_compete_knows (examples: compete-rules) -/
@[reflection] theorem textbook_compete_knows_contrapositive (c t : Nat) : ¬ (0 < c * t) → ¬ ((0 < c) ∧ (0 < t)) := fun hc hh => hc (textbook_compete_knows c t hh.1 hh.2)
