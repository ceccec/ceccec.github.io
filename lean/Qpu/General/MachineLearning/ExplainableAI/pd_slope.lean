import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.eval_set_sub_set
import Qpu.General.MachineLearning.ExplainableAI.pd
import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Xai

/-- The partial-dependence function of a linear model has constant slope `wᵢ`. -/
theorem pd_slope (m : Linear) (x : List Int) (i : Nat) (v : Int) (hi : i < x.length) :
    pd m x i (v + 1) - pd m x i v = m.weights.getD i 0 := by
  unfold pd
  rw [eval_set_sub_set m x i v (v + 1) hi]
  have e : v + 1 - v = 1 := by omega
  rw [e, Int.mul_one]

end Qpu.Xai
