import Qpu.Processing.QuantumGate.cnot
import Qpu.Processing.QuantumGate.swap

namespace Qpu.Verify.Gate

/-- Negative control: CNOT and SWAP are genuinely different gates. -/
theorem cnot_is_not_swap : cnot ≠ swap := by decide

end Qpu.Verify.Gate
