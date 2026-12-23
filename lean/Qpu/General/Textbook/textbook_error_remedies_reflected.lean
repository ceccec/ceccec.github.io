import Qpu.General.Textbook.textbook_error_remedies

/-- textbook_error_remedies reflected by its shape (examples: audit-remedies) -/
@[reflection] theorem textbook_error_remedies_reflected (e r : Nat) (h : r ≤ e) (σ : Nat) : σ - (e) = σ - (e - r + r) := congrArg (σ - ·) (Eq.symm (textbook_error_remedies e r h))
