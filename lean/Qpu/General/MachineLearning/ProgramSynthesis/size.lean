import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.Octave.c
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis
open Expr

/-- Program size: a literal `c` costs `c + 1`, so that each size class is finite. -/
def size : Expr → Nat
  | lit c => c + 1
  | var => 1
  | add a b => size a + size b + 1
  | mul a b => size a + size b + 1



end Qpu.ProgramSynthesis
