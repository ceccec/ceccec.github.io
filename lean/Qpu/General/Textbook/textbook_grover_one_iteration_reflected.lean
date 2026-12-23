import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_grover_one_iteration

/-- textbook_grover_one_iteration reflected by its shape (examples: algorithm-grover) -/
@[reflection] theorem textbook_grover_one_iteration_reflected (k : Nat) (θ : ℝ) (h : (2 * k + 1) * θ = Real.pi / 2) : (1) = (Real.sin ((2 * k + 1) * θ) ^ 2) := Eq.symm (textbook_grover_one_iteration k θ h)
