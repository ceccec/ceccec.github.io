import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.prune
import Qpu.General.Octave.c

namespace Qpu.ProgramSynthesis
open Expr

/-- Propagate every example of the spec through the candidate list. -/
def propagate : Spec → List Expr → List Expr
  | [], c => c
  | ex :: s, c => propagate s (prune ex c)












end Qpu.ProgramSynthesis
