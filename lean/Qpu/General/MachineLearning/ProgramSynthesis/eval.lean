import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.Octave.c
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis
open Expr

/-- Evaluation of a program on one input. -/
def eval : Expr → Nat → Nat
  | lit c, _ => c
  | var, x => x
  | add a b, x => eval a x + eval b x
  | mul a b, x => eval a x * eval b x


end Qpu.ProgramSynthesis
