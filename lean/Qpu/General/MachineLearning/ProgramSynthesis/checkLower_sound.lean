import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.checkLower
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.lower_le_eval
import Qpu.General.Thousand.bound

namespace Qpu.ProgramSynthesis

/-- Sketch "bidirectional_check" (soundness): a program passing the check meets the bound on
every input. -/
theorem checkLower_sound {e : Expr} {bound : Nat} (h : checkLower e bound = true) (x : Nat) :
    bound ≤ eval e x :=
  Nat.le_trans (of_decide_eq_true h) (lower_le_eval e x)

end Qpu.ProgramSynthesis
