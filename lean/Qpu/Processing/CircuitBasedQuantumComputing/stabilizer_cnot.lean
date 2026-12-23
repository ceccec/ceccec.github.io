import Qpu.Processing.CircuitBasedQuantumComputing.Exact
import Qpu.Processing.CircuitBasedQuantumComputing.ruleCNOT

namespace CircuitBasedQuantumComputing

/-- CNOT acts on every Pauli string exactly as its tableau rule says -/
theorem stabilizer_cnot : Exact CNOT ruleCNOT 1 := by decide +kernel

end CircuitBasedQuantumComputing
