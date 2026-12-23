import Qpu.General.Textbook.textbook_new_doors_proven

/-- textbook_new_doors_proven reflected by its shape (examples: repository-commit-folds, repository-commit-grows) -/
@[reflection] theorem textbook_new_doors_proven_reflected (news proven : Nat) (hp : proven ≤ news) (hu : news - proven = 0) (σ : Nat) : σ - (news) = σ - (proven) := congrArg (σ - ·) (Eq.symm (textbook_new_doors_proven news proven hp hu))
