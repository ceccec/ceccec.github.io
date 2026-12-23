import Qpu.General.MachineLearning.ExplainableAI.Attention
import Qpu.General.MachineLearning.ExplainableAI.attention_concat

namespace Qpu.Xai

theorem attention_concat_weights {T₁ T₂ : Nat} (A : Attention T₁) (B : Attention T₂) :
    (attention_concat A B).weights = A.weights ++ B.weights := rfl

end Qpu.Xai
