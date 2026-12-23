import Qpu.Processing.QuantumGate.cnot
import Qpu.Processing.QuantumGate.id4

namespace Qpu.Verify.Gate

/-- CNOT² = I₄: entangling twice un-entangles. -/
theorem cnot_is_an_involution : cnot * cnot = id4 := by decide

end Qpu.Verify.Gate
