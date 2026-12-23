import Qpu.General.MachineLearning.ExplainableAI.Le
import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.dot_mono
import Qpu.General.MachineLearning.ProgramSynthesis.eval_mono

namespace Qpu.Xai

/-- **Monotonicity**: a linear model with nonnegative weights is monotone (the
sketch's "monotone ⇒ ∃ grad ≥ 0" reversed into the usable direction). -/
theorem eval_mono (m : Linear) (x y : List Int) (hw : ∀ a ∈ m.weights, 0 ≤ a) (hxy : Le x y) :
    m.eval x ≤ m.eval y := by
  unfold Linear.eval
  exact Int.add_le_add_left (dot_mono m.weights x y hw hxy) m.bias

end Qpu.Xai
