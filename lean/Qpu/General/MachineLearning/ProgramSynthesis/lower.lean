import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.Octave.c
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis
open Expr

/-- Refinement-type inference: a lower bound on every output of the program. -/
def lower : Expr → Nat
  | lit c => c
  | var => 0
  | add a b => lower a + lower b
  | mul a b => lower a * lower b




end Qpu.ProgramSynthesis
