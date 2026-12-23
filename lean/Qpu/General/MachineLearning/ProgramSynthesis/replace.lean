import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Pos
import Qpu.General.Octave.c
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis
open Expr

/-- Replace the subterm at a position (no-op when the position does not exist). -/
def replace : Expr → Pos → Expr → Expr
  | _, .here, new => new
  | add a b, .left p, new => add (replace a p new) b
  | add a b, .right p, new => add a (replace b p new)
  | mul a b, .left p, new => mul (replace a p new) b
  | mul a b, .right p, new => mul a (replace b p new)
  | lit c, .left _, _ => lit c
  | lit c, .right _, _ => lit c
  | var, .left _, _ => var
  | var, .right _, _ => var







end Qpu.ProgramSynthesis
