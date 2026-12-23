import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_handle_scales

/-- textbook_handle_scales reflected by its shape (examples: algorithm-handle-capacity) -/
@[reflection] theorem textbook_handle_scales_reflected (k : ℕ) : ((16 * 16 ^ k) = (16 ^ (k + 1))) ∧ ((4 * k + 4) = (4 * (k + 1))) ∧ ((2 ^ (4 * k)) = ((2 ^ 4) ^ k)) := ⟨Eq.symm (textbook_handle_scales k).1, Eq.symm (textbook_handle_scales k).2.1, Eq.symm (textbook_handle_scales k).2.2⟩
