import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.eval_sub_set
import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Xai

/-- **Sensitivity**: perturbing feature `i` by `δ` changes the output by `wᵢ δ`. -/
theorem sensitivity_eq_weight (m : Linear) (x : List Int) (i : Nat) (δ : Int)
    (hi : i < x.length) :
    m.eval (x.set i (x.getD i 0 + δ)) - m.eval x = m.weights.getD i 0 * δ := by
  have h := eval_sub_set m x i (x.getD i 0 + δ) hi
  have e : x.getD i 0 - (x.getD i 0 + δ) = -δ := by omega
  rw [e, Int.mul_neg] at h
  omega

end Qpu.Xai
