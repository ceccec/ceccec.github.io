import Qpu.General.MachineLearning.ProgramSynthesis.Example
import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.Physics.Laureate.holds

namespace Qpu.ProgramSynthesis

/-- Sketch "input_output_consistency": the per-example check decides exactly consistency. -/
theorem holds_iff (e : Expr) (ex : Example) : holds e ex = true ↔ eval e ex.1 = ex.2 := by
  simp [holds]

end Qpu.ProgramSynthesis
