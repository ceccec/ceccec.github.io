import Qpu.General.Textbook.textbook_code_folds

/-- textbook_code_folds reflected by its shape (examples: repository-commit-folds, repository-commit-grows, repository-commit-joined) -/
@[reflection] theorem textbook_code_folds_reflected (s a r : Nat) (h : a ≤ r) (hr : r ≤ s) (σ : Nat) : σ - (s) ≤ σ - (s + a - r) := Nat.sub_le_sub_left (textbook_code_folds s a r h hr) σ
