import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.sensitivity_eq_weight
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Xai

/-- **SmoothGrad / noise robustness**: the finite-difference gradient at any
(noisy) point `x'` is the same weight as at `x`. -/
theorem sensitivity_noise_invariant (m : Linear) (x x' : List Int) (i : Nat) (δ : Int)
    (hi : i < x.length) (hi' : i < x'.length) :
    m.eval (x'.set i (x'.getD i 0 + δ)) - m.eval x' =
      m.eval (x.set i (x.getD i 0 + δ)) - m.eval x := by
  rw [sensitivity_eq_weight m x i δ hi, sensitivity_eq_weight m x' i δ hi']

end Qpu.Xai
