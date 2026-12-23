import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Sha3.w
import Qpu.General.Textbook.textbook_penalty_free_under_budget

/-- textbook_penalty_free_under_budget reflected by its shape (examples: repository-penalty-under-budget) -/
@[reflection] theorem textbook_penalty_free_under_budget_reflected (b w c : ℕ) (hw : w ≤ b) (hc : c ≤ b) : (0) = ((w - b) + (c - b)) := Eq.symm (textbook_penalty_free_under_budget b w c hw hc)
