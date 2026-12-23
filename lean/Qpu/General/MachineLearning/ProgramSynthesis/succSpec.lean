import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec

namespace Qpu.ProgramSynthesis
open Expr

/-- The successor spec `0 ↦ 1, 1 ↦ 2, 2 ↦ 3`. -/
def succSpec : Spec := [(0, 1), (1, 2), (2, 3)]



end Qpu.ProgramSynthesis
