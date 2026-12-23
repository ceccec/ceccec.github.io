import Qpu.General.Textbook.textbook_context_balanced

/-- textbook_context_balanced reflected by its shape (examples: extend-out-balanced) -/
@[reflection] theorem textbook_context_balanced_reflected (full kept : Nat) (h : kept ≤ full) (σ : Nat) : σ - (full) = σ - (full - kept + kept) := congrArg (σ - ·) (Eq.symm (textbook_context_balanced full kept h))
