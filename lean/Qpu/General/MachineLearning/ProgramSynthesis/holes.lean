import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Sketch
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis
open Expr

/-- Number of holes. -/
def holes : Sketch → Nat
  | .hole => 1
  | .lit _ => 0
  | .var => 0
  | .add a b => holes a + holes b
  | .mul a b => holes a + holes b


end Qpu.ProgramSynthesis
