import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Pos
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis
open Expr

/-- The subterm at a position, if any. -/
def get? : Expr → Pos → Option Expr
  | e, .here => some e
  | add a _, .left p => get? a p
  | add _ b, .right p => get? b p
  | mul a _, .left p => get? a p
  | mul _ b, .right p => get? b p
  | lit _, .left _ => none
  | lit _, .right _ => none
  | var, .left _ => none
  | var, .right _ => none


end Qpu.ProgramSynthesis
