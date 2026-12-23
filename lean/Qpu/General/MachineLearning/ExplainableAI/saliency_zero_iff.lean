import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.getD_map_natAbs
import Qpu.General.MachineLearning.ExplainableAI.saliency
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Xai

/-- Saliency vanishes exactly when the weight does. -/
theorem saliency_zero_iff (m : Linear) (i : Nat) :
    (saliency m).getD i 0 = 0 ↔ m.weights.getD i 0 = 0 := by
  unfold saliency
  rw [getD_map_natAbs]
  exact Int.natAbs_eq_zero

end Qpu.Xai
