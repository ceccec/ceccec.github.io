import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.Verify.Correct.syndrome

namespace QuantumErrorCorrection

/-- Steane: each single-qubit error trips its own nonzero syndrome, the position it names -/
theorem steane_corrects : ∀ i, i < 7 → syndrome i = i + 1 := by decide

end QuantumErrorCorrection
