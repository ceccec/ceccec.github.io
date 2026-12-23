import Qpu.General.MachineLearning.ExplainableAI.Attention
import Qpu.General.MachineLearning.ExplainableAI.rollout
import Qpu.General.MachineLearning.ExplainableAI.sum_rollout
import Qpu.General.Sha3.b

namespace Qpu.Xai

/-- **Attention rollout**: an attention row with total `T` rolled through attention
rows with total `T` is normalised at scale `T · T`. -/
theorem attention_rollout_normalised {T : Nat} (A : Attention T) (B : List (Attention T))
    (hl : A.weights.length ≤ B.length) :
    (rollout A.weights (B.map Attention.weights)).sum = T * T := by
  rw [sum_rollout A.weights _ T (fun r hr => by
        obtain ⟨b, _, rfl⟩ := List.mem_map.mp hr
        exact b.sums)
      (by rw [List.length_map]; exact hl), A.sums]

end Qpu.Xai
