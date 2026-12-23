import Qpu.General.Textbook.textbook_qaoa_params

/-- textbook_qaoa_params reflected by its shape (examples: clay-relation-14) -/
@[reflection] theorem textbook_qaoa_params_reflected (p : Nat) (σ : Nat) : σ - (2 * p + 2) = σ - (2 * (p + 1)) := congrArg (σ - ·) (Eq.symm (textbook_qaoa_params p))
