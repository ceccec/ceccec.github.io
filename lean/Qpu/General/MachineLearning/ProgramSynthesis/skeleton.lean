import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Sketch
import Qpu.General.Octave.c
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis
open Expr

/-- Size of the hole-free part. -/
def skeleton : Sketch → Nat
  | .hole => 0
  | .lit c => c + 1
  | .var => 1
  | .add a b => skeleton a + skeleton b + 1
  | .mul a b => skeleton a + skeleton b + 1





end Qpu.ProgramSynthesis
