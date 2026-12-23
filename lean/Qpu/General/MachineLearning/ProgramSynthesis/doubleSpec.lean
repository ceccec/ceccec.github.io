import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec

namespace Qpu.ProgramSynthesis
open Expr

/-- The doubling spec `1 ↦ 2, 3 ↦ 6`. -/
def doubleSpec : Spec := [(1, 2), (3, 6)]




end Qpu.ProgramSynthesis
