import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.sensitivity_eq_weight
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Xai

/-- **Sensitivity ratio** `output change / perturbation` is the weight, for any
nonzero perturbation (the sketch's `sensitivity = output_change / perturbation`). -/
theorem sensitivity_ratio (m : Linear) (x : List Int) (i : Nat) (δ : Int)
    (hi : i < x.length) (hδ : δ ≠ 0) :
    (m.eval (x.set i (x.getD i 0 + δ)) - m.eval x) / δ = m.weights.getD i 0 := by
  rw [sensitivity_eq_weight m x i δ hi]
  exact Int.mul_ediv_cancel _ hδ

end Qpu.Xai
