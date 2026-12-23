import Qpu.General.MachineLearning.ExplainableAI.Attention

namespace Qpu.Xai

/-- **Heads concatenate**: two heads with totals `T₁`, `T₂` form one with `T₁ + T₂`. -/
def attention_concat {T₁ T₂ : Nat} (A : Attention T₁) (B : Attention T₂) : Attention (T₁ + T₂) :=
  ⟨A.weights ++ B.weights, by rw [List.sum_append, A.sums, B.sums]⟩


end Qpu.Xai
