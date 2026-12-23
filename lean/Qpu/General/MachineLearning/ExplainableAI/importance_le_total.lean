import Qpu.General.MachineLearning.ExplainableAI.importance
import Qpu.General.MachineLearning.ExplainableAI.mem_le_sum
import Qpu.General.MlDsa.k

namespace Qpu.Xai

/-- **Feature importance is bounded**: every importance is at most the total
importance (the sketch's `0 ≤ f i ≤ 1` with the total in the role of `1`). -/
theorem importance_le_total (a : List Int) (k : Nat) (h : k ∈ importance a) :
    k ≤ (importance a).sum := mem_le_sum _ k h

end Qpu.Xai
