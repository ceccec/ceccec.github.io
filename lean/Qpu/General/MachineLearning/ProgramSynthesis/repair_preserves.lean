import Qpu.General.MachineLearning.ProgramSynthesis.Example
import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Pos
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.eval_replace
import Qpu.General.MachineLearning.ProgramSynthesis.replace

namespace Qpu.ProgramSynthesis

/-- Sketch "repair_patch_exists" / "example_driven_repair": a one-substitution repair preserves
every test on whose input the patch agrees with the replaced subterm. -/
theorem repair_preserves {e : Expr} {p : Pos} {old new : Expr} (hget : get? e p = some old)
    {ex : Example} (hpass : eval e ex.1 = ex.2) (hagree : eval new ex.1 = eval old ex.1) :
    eval (replace e p new) ex.1 = ex.2 := by
  rw [eval_replace e p hget hagree]
  exact hpass

end Qpu.ProgramSynthesis
