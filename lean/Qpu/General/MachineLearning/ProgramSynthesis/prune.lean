import Qpu.General.MachineLearning.ProgramSynthesis.Example
import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.Physics.Laureate.holds

namespace Qpu.ProgramSynthesis
open Expr

/-- Filter a candidate list by one example. -/
def prune (ex : Example) (cands : List Expr) : List Expr := cands.filter (fun e => holds e ex)


end Qpu.ProgramSynthesis
