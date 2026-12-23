import Qpu.General.MachineLearning.ExplainableAI.ablation
import Qpu.General.MachineLearning.ExplainableAI.blend
import Qpu.General.MachineLearning.ExplainableAI.telescope
import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b

namespace Qpu.Xai

/-- **Attribution completeness for any model**: the ablation attributions sum to
`f(x) − f(baseline)`. Tactic: telescoping. -/
theorem ablation_complete (f : List Int → Int) (x b : List Int) (h : x.length = b.length) :
    (ablation f x b).sum = f x - f b := by
  unfold ablation
  rw [telescope (fun k => f (blend x b k))]
  simp only [blend, List.take_zero, List.drop_zero, List.nil_append, List.drop_length,
    List.append_nil]
  rw [h, List.take_length]

end Qpu.Xai
