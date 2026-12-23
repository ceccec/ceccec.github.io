import Qpu.General.Textbook.textbook_code_folds

/-- the contrapositive of textbook_code_folds (examples: repository-commit-folds, repository-commit-grows, repository-commit-joined) -/
@[reflection] theorem textbook_code_folds_contrapositive (s a r : Nat) : ¬ (s + a - r ≤ s) → ¬ ((a ≤ r) ∧ (r ≤ s)) := fun hc hh => hc (textbook_code_folds s a r hh.1 hh.2)
