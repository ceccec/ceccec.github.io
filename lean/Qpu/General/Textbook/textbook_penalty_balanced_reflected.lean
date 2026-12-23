import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_penalty_balanced

/-- textbook_penalty_balanced reflected by its shape (examples: repository-penalty) -/
@[reflection] theorem textbook_penalty_balanced_reflected (d c : Nat) (h : d = c) (σ : Nat) : σ - (0) = σ - (d - c) := congrArg (σ - ·) (Eq.symm (textbook_penalty_balanced d c h))
