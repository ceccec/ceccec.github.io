import Qpu.General.MachineLearning.ExplainableAI.Chain
import Qpu.General.MachineLearning.ExplainableAI.propagateAll
import Qpu.General.MachineLearning.ExplainableAI.propagate_sum
import Qpu.General.MachineLearning.ProgramSynthesis.propagate
import Qpu.Processing.QuantumGate.S

namespace Qpu.Xai

/-- **LRP conservation** across a whole network: the final relevance total equals the
output relevance total exactly (the sketch's `≤ 1` becomes `=`). -/
theorem lrp_conservation (R : List Nat) (Ss : List (List (List Nat))) (h : Chain R Ss) :
    (propagateAll R Ss).sum = R.sum := by
  induction Ss generalizing R with
  | nil => rfl
  | cons S Ss ih =>
    obtain ⟨hS, hc⟩ := h
    rw [propagateAll, ih (propagate S) hc, propagate_sum, hS]

end Qpu.Xai
