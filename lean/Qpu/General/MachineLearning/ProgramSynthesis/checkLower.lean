import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.lower
import Qpu.General.Thousand.bound

namespace Qpu.ProgramSynthesis
open Expr

/-- Bidirectional check of a program against an expected lower bound. -/
def checkLower (e : Expr) (bound : Nat) : Bool := decide (bound ≤ lower e)





end Qpu.ProgramSynthesis
