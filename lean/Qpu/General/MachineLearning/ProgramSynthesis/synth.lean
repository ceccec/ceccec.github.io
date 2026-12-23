import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB
import Qpu.General.MachineLearning.ProgramSynthesis.upTo
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis
open Expr

/-- Bounded enumerative synthesis: the first program of size `≤ k` meeting the spec. -/
def synth (k : Nat) (s : Spec) : Option Expr := (upTo k).find? (fun e => satisfiesB e s)






end Qpu.ProgramSynthesis
