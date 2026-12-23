import Qpu.Physics.Operator
import Qpu.Processing.CircuitBasedQuantumComputing.Exact
import Qpu.Processing.CircuitBasedQuantumComputing.ruleH0
import Qpu.Processing.CircuitBasedQuantumComputing.ruleH1
import Qpu.Processing.QuantumGate.H

namespace CircuitBasedQuantumComputing

/-- H on either qubit acts on every Pauli string exactly as its tableau rule says (times the factor 2 its scale carries) -/
theorem stabilizer_hadamard : Exact (kron 2 H idm) ruleH0 2 ∧ Exact (kron 2 idm H) ruleH1 2 := by decide +kernel

end CircuitBasedQuantumComputing
