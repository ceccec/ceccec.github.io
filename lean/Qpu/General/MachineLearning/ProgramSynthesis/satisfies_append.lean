import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies

namespace Qpu.ProgramSynthesis

/-- Sketch "top_down_decomposition": a specification splits into conjunctive subgoals. -/
theorem satisfies_append {e : Expr} (s t : Spec) :
    satisfies e (s ++ t) ↔ satisfies e s ∧ satisfies e t := by
  simp [satisfies, List.mem_append, or_imp, forall_and]

end Qpu.ProgramSynthesis
