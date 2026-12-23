import Qpu.General.MachineLearning.ProgramSynthesis.Example
import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.replace

namespace Qpu.ProgramSynthesis

/-- Sketch "example_driven_repair": any single failing test is fixed by one root patch. -/
theorem repair_root (e : Expr) (ex : Example) : eval (replace e .here (lit ex.2)) ex.1 = ex.2 := by
  simp [replace, eval]

end Qpu.ProgramSynthesis
