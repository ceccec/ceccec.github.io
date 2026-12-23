import Qpu.General.MachineLearning.ProgramSynthesis.Example
import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.Physics.Laureate.holds

namespace Qpu.ProgramSynthesis
open Expr

/-- Boolean check of one example. -/
def holds (e : Expr) (ex : Example) : Bool := eval e ex.1 == ex.2

end Qpu.ProgramSynthesis
