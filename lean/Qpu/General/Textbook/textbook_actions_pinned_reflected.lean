import Qpu.General.Textbook.textbook_actions_pinned

/-- textbook_actions_pinned reflected by its shape (examples: repository-actions-tag-pinned, repository-actions-sha-pinned) -/
@[reflection] theorem textbook_actions_pinned_reflected (u p : Nat) : (u = 0 ∧ p = 0) ↔ (u + p = 0) := Iff.symm (textbook_actions_pinned u p)
