import Qpu.General.MachineLearning.ExplainableAI.fidelity

namespace Qpu.Xai

/-- A perfect surrogate has full fidelity. -/
theorem fidelity_self (f : List Int → Int) (data : List (List Int)) :
    fidelity f f data = data.length := by
  simp [fidelity]

end Qpu.Xai
