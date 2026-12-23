import Qpu.General.MachineLearning.ProgramSynthesis.Equiv
import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies_of_equiv
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies_trace
import Qpu.General.MachineLearning.ProgramSynthesis.trace

namespace Qpu.ProgramSynthesis

/-- Any program equivalent to the traced one satisfies the learned spec. -/
theorem equiv_satisfies_trace {e₁ e₂ : Expr} (h : Equiv e₁ e₂) (inputs : List Nat) :
    satisfies e₂ (trace e₁ inputs) :=
  (satisfies_of_equiv h).mp (satisfies_trace e₁ inputs)

end Qpu.ProgramSynthesis
