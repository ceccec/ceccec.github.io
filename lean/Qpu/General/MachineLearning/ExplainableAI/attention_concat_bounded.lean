import Qpu.General.MachineLearning.ExplainableAI.Attention
import Qpu.General.MachineLearning.ExplainableAI.attention_concat
import Qpu.General.MachineLearning.ExplainableAI.attention_weight_le_total
import Qpu.General.Sha3.w

namespace Qpu.Xai

theorem attention_concat_bounded {T₁ T₂ : Nat} (A : Attention T₁) (B : Attention T₂) (w : Nat)
    (h : w ∈ (attention_concat A B).weights) : w ≤ T₁ + T₂ :=
  attention_weight_le_total (attention_concat A B) w h

end Qpu.Xai
