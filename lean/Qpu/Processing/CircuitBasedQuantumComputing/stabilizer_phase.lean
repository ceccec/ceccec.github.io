import Qpu.Physics.Operator
import Qpu.Processing.CircuitBasedQuantumComputing.Exact
import Qpu.Processing.CircuitBasedQuantumComputing.ruleS0
import Qpu.Processing.CircuitBasedQuantumComputing.ruleS1
import Qpu.Processing.QuantumGate.S

namespace CircuitBasedQuantumComputing

/-- S on either qubit acts on every Pauli string exactly as its tableau rule says -/
theorem stabilizer_phase : Exact (kron 2 S idm) ruleS0 1 ∧ Exact (kron 2 idm S) ruleS1 1 := by decide +kernel

end CircuitBasedQuantumComputing
