import Qpu.General.Textbook.textbook_machine_allow_list

/-- the contrapositive of textbook_machine_allow_list (examples: repository-machine-actions, repository-machine-refused, repository-machine-push-unconfirmed, repository-machine-worktree-unconfirmed, repository-machine-tag-confirmed, repository-machine-commit-deferred) -/
@[reflection] theorem textbook_machine_allow_list_contrapositive (asked allowed : Nat) : ¬ (asked - allowed + allowed = asked) → ¬ ((allowed ≤ asked)) := fun hc hh => hc (textbook_machine_allow_list asked allowed hh)
