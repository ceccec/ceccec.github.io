import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.holds_iff
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB

namespace Qpu.ProgramSynthesis

/-- Sketch "smt_decidable" / "witness_generation": the Boolean checker agrees with the Prop,
so satisfaction of a finite specification is decidable. -/
theorem satisfiesB_iff (e : Expr) (s : Spec) : satisfiesB e s = true ↔ satisfies e s := by
  simp [satisfiesB, satisfies, List.all_eq_true, holds_iff]

end Qpu.ProgramSynthesis
