import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis
open Expr

/-- Bounded satisfiability as a Boolean. -/
def satisfiable (k : Nat) (s : Spec) : Bool := (synth k s).isSome




end Qpu.ProgramSynthesis
