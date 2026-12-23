import Qpu.General.Textbook.textbook_carry_release

/-- textbook_carry_release reflected by its shape (examples: repository-workflow) -/
@[reflection] theorem textbook_carry_release_reflected (version carried : Nat) (h : carried = 0) (σ : Nat) : σ - (version + 1) = σ - (version + 1 + carried) := congrArg (σ - ·) (Eq.symm (textbook_carry_release version carried h))
