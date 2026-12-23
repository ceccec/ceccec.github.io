import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_difference_leads

/-- the contrapositive of textbook_difference_leads (examples: audit-difference) -/
@[reflection] theorem textbook_difference_leads_contrapositive (a b c : Nat) : ¬ ((a - c) + (b - c) = a + b - 2 * c) → ¬ ((c ≤ a) ∧ (c ≤ b)) := fun hc hh => hc (textbook_difference_leads a b c hh.1 hh.2)
