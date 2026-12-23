import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.getD_set_ne
import Qpu.General.MachineLearning.ExplainableAI.influence
import Qpu.General.MlDsa.k

namespace Qpu.Xai

/-- **Influence stability**: the influence of sample `j` is unchanged by altering any
other sample `k ≠ j`. -/
theorem influence_stability (m : Linear) (y : List Int) (j k : Nat) (v : Int) (h : k ≠ j) :
    influence m (y.set k v) j = influence m y j := by
  unfold influence
  rw [getD_set_ne y k j v 0 h]

end Qpu.Xai
