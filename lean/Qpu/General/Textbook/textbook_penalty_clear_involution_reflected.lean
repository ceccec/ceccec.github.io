import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_penalty_clear_involution

/-- textbook_penalty_clear_involution reflected by its shape (examples: repository-penalty-clear) -/
@[reflection] theorem textbook_penalty_clear_involution_reflected (opn n : Nat) (σ : Nat) : σ - (opn) = σ - (opn + n - n) := congrArg (σ - ·) (Eq.symm (textbook_penalty_clear_involution opn n))
