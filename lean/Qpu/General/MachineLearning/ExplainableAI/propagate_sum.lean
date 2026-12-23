import Qpu.General.MachineLearning.ExplainableAI.sum_foldl_vadd
import Qpu.General.MachineLearning.ProgramSynthesis.propagate

namespace Qpu.Xai

/-- **Conservation through one layer**: the lower relevance total equals the sum of
the split totals. -/
theorem propagate_sum (splits : List (List Nat)) :
    (propagate splits).sum = (splits.map List.sum).sum := by
  unfold propagate
  rw [sum_foldl_vadd]
  simp

end Qpu.Xai
