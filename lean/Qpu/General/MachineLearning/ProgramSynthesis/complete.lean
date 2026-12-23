import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Sketch
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.fill
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB
import Qpu.General.MachineLearning.ProgramSynthesis.upTo
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis
open Expr

/-- Sketch completion: the first program of size `≤ k` whose filling meets the spec. -/
def complete (k : Nat) (sk : Sketch) (s : Spec) : Option Expr :=
  (upTo k).find? (fun e => satisfiesB (fill sk e) s)





end Qpu.ProgramSynthesis
