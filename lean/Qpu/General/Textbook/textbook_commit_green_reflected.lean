import Qpu.General.Textbook.textbook_commit_green

/-- textbook_commit_green reflected by its shape (examples: repository-refuse-commit) -/
@[reflection] theorem textbook_commit_green_reflected (green skipped : Nat) (σ : Nat) : σ - (green + skipped) = σ - (green + skipped + 0) := congrArg (σ - ·) (Eq.symm (textbook_commit_green green skipped))
