import Qpu.General.MachineLearning.ExplainableAI.ablation
import Qpu.General.MachineLearning.ExplainableAI.ablation_complete
import Qpu.General.MachineLearning.ExplainableAI.importance
import Qpu.General.MachineLearning.ExplainableAI.natAbs_sum_le
import Qpu.General.Sha3.b

namespace Qpu.Xai

/-- The total importance bounds the absolute output change. -/
theorem output_change_le_total_importance (f : List Int → Int) (x b : List Int)
    (h : x.length = b.length) :
    (f x - f b).natAbs ≤ (importance (ablation f x b)).sum := by
  rw [← ablation_complete f x b h]
  exact natAbs_sum_le _

end Qpu.Xai
