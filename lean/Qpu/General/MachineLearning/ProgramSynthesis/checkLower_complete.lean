import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.checkLower
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.eval_zero
import Qpu.General.Thousand.bound

namespace Qpu.ProgramSynthesis

/-- Sketch "bidirectional_check" (completeness): a program meeting the bound everywhere passes. -/
theorem checkLower_complete {e : Expr} {bound : Nat} (h : ∀ x, bound ≤ eval e x) :
    checkLower e bound = true :=
  decide_eq_true (by rw [← eval_zero]; exact h 0)

end Qpu.ProgramSynthesis
