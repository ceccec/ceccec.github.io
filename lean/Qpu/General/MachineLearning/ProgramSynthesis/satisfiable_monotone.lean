import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.eval_mono
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.Vocabulary.e1

namespace Qpu.ProgramSynthesis

/-- Sketch "correct_program_exists" is false in general: a satisfiable spec must be monotone. -/
theorem satisfiable_monotone {e : Expr} {s : Spec} (h : satisfies e s) {x y x' y' : Nat}
    (h₁ : (x, y) ∈ s) (h₂ : (x', y') ∈ s) (hx : x ≤ x') : y ≤ y' := by
  have e1 : eval e x = y := h (x, y) h₁
  have e2 : eval e x' = y' := h (x', y') h₂
  rw [← e1, ← e2]
  exact eval_mono e hx

end Qpu.ProgramSynthesis
