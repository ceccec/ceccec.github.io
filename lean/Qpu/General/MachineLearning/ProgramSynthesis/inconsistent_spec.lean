import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies

namespace Qpu.ProgramSynthesis

/-- Labelled counterexample: an inconsistent spec (two outputs for one input) has no program. -/
theorem inconsistent_spec (e : Expr) : ¬ satisfies e [(0, 0), (0, 1)] := fun h =>
  absurd ((h (0, 0) (by simp)).symm.trans (h (0, 1) (by simp))) (by decide)

end Qpu.ProgramSynthesis
