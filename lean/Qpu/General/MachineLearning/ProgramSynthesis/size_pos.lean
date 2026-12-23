import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.size

namespace Qpu.ProgramSynthesis

theorem size_pos (e : Expr) : 0 < size e := by
  cases e <;> simp [size]

end Qpu.ProgramSynthesis
