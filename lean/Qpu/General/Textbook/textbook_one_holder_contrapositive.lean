import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_one_holder

/-- the contrapositive of textbook_one_holder (examples: audit-shapes-one-holder) -/
@[reflection] theorem textbook_one_holder_contrapositive (k : Nat) : ¬ (k - (k - 1) = 1) → ¬ ((1 ≤ k)) := fun hc hh => hc (textbook_one_holder k hh)
