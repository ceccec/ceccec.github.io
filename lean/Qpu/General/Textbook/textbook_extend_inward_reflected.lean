import Qpu.General.Textbook.textbook_extend_inward

/-- textbook_extend_inward reflected by its shape (examples: extend-in-docs) -/
@[reflection] theorem textbook_extend_inward_reflected (mine : Nat) (σ : Nat) : σ - (1) = σ - (mine + 1 - mine) := congrArg (σ - ·) (Eq.symm (textbook_extend_inward mine))
