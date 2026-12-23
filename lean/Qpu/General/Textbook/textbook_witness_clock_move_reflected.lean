import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_witness_clock_move

/-- textbook_witness_clock_move reflected by its shape (examples: verify-witness-move) -/
@[reflection] theorem textbook_witness_clock_move_reflected (k : Nat) (σ : Nat) : (σ - (2 * k + 2) = σ - (2 * (k + 1))) ∧ (σ - (2 * k - 2) = σ - (2 * (k - 1))) := ⟨congrArg (σ - ·) (Eq.symm (textbook_witness_clock_move k).1), congrArg (σ - ·) (Eq.symm (textbook_witness_clock_move k).2)⟩
