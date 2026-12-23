import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.eval_mono
import Qpu.General.MachineLearning.ProgramSynthesis.eval_zero
import Qpu.General.MachineLearning.ProgramSynthesis.lower

namespace Qpu.ProgramSynthesis

/-- Sketch "refinement_type_synthesis" / "abstraction_preserves_safety" / "typed_program_valid":
the inferred refinement `{v | lower e ≤ v}` is sound for every input. -/
theorem lower_le_eval (e : Expr) (x : Nat) : lower e ≤ eval e x := by
  rw [← eval_zero]
  exact eval_mono e (Nat.zero_le x)

end Qpu.ProgramSynthesis
