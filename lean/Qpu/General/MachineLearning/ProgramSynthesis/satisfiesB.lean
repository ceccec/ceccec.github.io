import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB_iff
import Qpu.Physics.Laureate.holds

namespace Qpu.ProgramSynthesis
open Expr

/-- Boolean check of a whole specification. -/
def satisfiesB (e : Expr) (s : Spec) : Bool := s.all (holds e)
instance (e : Expr) (s : Spec) : Decidable (satisfies e s) :=
  decidable_of_iff _ (satisfiesB_iff e s)


end Qpu.ProgramSynthesis
