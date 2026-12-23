import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_difference_leads

/-- textbook_difference_leads reflected by its shape (examples: audit-difference) -/
@[reflection] theorem textbook_difference_leads_reflected (a b c : Nat) (ha : c ≤ a) (hb : c ≤ b) (σ : Nat) : σ - (a + b - 2 * c) = σ - ((a - c) + (b - c)) := congrArg (σ - ·) (Eq.symm (textbook_difference_leads a b c ha hb))
