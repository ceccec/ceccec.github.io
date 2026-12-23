import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.eval

namespace Qpu.ProgramSynthesis
open Expr

def trace (e : Expr) (inputs : List Nat) : Spec := inputs.map fun x => (x, eval e x)





end Qpu.ProgramSynthesis
