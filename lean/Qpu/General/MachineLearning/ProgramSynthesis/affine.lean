import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis
open Expr

/-- Sketch "grammar_expressive_power": every affine map `x ↦ a * x + b` is expressible. -/
def affine (a b : Nat) : Expr := add (mul (lit a) var) (lit b)




end Qpu.ProgramSynthesis
