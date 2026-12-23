import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.eval_sub_set
import Qpu.General.MachineLearning.ExplainableAI.influence

namespace Qpu.Xai

/-- **Influence = leave-one-out**: removing sample `j` (setting its label to `0`)
changes the prediction by exactly its influence. -/
theorem influence_loo (m : Linear) (y : List Int) (j : Nat) (hj : j < y.length) :
    m.eval y - m.eval (y.set j 0) = influence m y j := by
  rw [eval_sub_set m y j 0 hj, Int.sub_zero]
  rfl

end Qpu.Xai
