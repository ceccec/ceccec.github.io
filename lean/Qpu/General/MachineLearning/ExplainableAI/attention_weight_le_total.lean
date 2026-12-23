import Qpu.General.MachineLearning.ExplainableAI.Attention
import Qpu.General.MachineLearning.ExplainableAI.mem_le_sum
import Qpu.General.Sha3.w

namespace Qpu.Xai

/-- **Attention is bounded**: every weight is at most the total. -/
theorem attention_weight_le_total {T : Nat} (A : Attention T) (w : Nat) (h : w ∈ A.weights) :
    w ≤ T := by
  have := mem_le_sum A.weights w h
  rw [A.sums] at this
  exact this

end Qpu.Xai
