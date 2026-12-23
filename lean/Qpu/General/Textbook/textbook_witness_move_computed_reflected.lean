import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_witness_move_computed

/-- textbook_witness_move_computed reflected by its shape (examples: verify-witness-move, verify-witness-move-110) -/
@[reflection] theorem textbook_witness_move_computed_reflected (k : ℕ) (h : 1 ≤ k) : ((1) = ((2 * k - 2 * (k - 1)) / 2)) ∧ ((1) = ((2 * (k + 1) - 2 * k) / 2)) ∧ ((0) = ((2 * (k + 1) - 2 * k) / 2 - (2 * k - 2 * (k - 1)) / 2)) := ⟨Eq.symm (textbook_witness_move_computed k h).1, Eq.symm (textbook_witness_move_computed k h).2.1, Eq.symm (textbook_witness_move_computed k h).2.2⟩
