import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.eval

namespace Qpu.ProgramSynthesis
open Expr

/-- The program meets every example of the specification. -/
def satisfies (e : Expr) (s : Spec) : Prop := ∀ ex ∈ s, eval e ex.1 = ex.2




end Qpu.ProgramSynthesis
