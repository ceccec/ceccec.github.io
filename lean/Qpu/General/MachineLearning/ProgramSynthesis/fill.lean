import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Sketch
import Qpu.General.Octave.c
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis
open Expr

/-- Fill every hole with the same program. -/
def fill : Sketch → Expr → Expr
  | .hole, e => e
  | .lit c, _ => lit c
  | .var, _ => var
  | .add a b, e => add (fill a e) (fill b e)
  | .mul a b, e => mul (fill a e) (fill b e)


end Qpu.ProgramSynthesis
