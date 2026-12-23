import Qpu.General.Textbook.textbook_machine_allow_list

/-- textbook_machine_allow_list reflected by its shape (examples: repository-machine-actions, repository-machine-refused, repository-machine-push-unconfirmed, repository-machine-worktree-unconfirmed, repository-machine-tag-confirmed, repository-machine-commit-deferred) -/
@[reflection] theorem textbook_machine_allow_list_reflected (asked allowed : Nat) (h : allowed ≤ asked) (σ : Nat) : σ - (asked) = σ - (asked - allowed + allowed) := congrArg (σ - ·) (Eq.symm (textbook_machine_allow_list asked allowed h))
