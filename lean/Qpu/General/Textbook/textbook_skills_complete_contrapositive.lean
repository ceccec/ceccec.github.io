import Qpu.General.Textbook.textbook_skills_complete
import Qpu.Physics.Laureate.named

/-- the contrapositive of textbook_skills_complete (examples: textbook-scripts-skills) -/
@[reflection] theorem textbook_skills_complete_contrapositive (boxes skilled terms named : Nat) : ¬ (skilled + 1 = boxes + 1 ∧ named + (terms - named) = terms) → ¬ ((skilled = boxes) ∧ (named ≤ terms)) := fun hc hh => hc (textbook_skills_complete boxes skilled terms named hh.1 hh.2)
