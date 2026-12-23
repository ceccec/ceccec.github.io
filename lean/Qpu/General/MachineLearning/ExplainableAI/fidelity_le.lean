import Qpu.General.MachineLearning.ExplainableAI.fidelity
import Qpu.Processing.QuantumGate.g

namespace Qpu.Xai

/-- **Fidelity is bounded** by the data size (the sketch's `fidelity ≤ 1`). -/
theorem fidelity_le (f g : List Int → Int) (data : List (List Int)) :
    fidelity f g data ≤ data.length := List.length_filter_le _ _

end Qpu.Xai
