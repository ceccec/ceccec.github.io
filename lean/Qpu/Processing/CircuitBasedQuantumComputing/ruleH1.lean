import Qpu.Processing.CircuitBasedQuantumComputing.Pauli2
import Qpu.Processing.CircuitBasedQuantumComputing.signFlip

namespace CircuitBasedQuantumComputing
open HilbertSpace Operator QuantumGate

/-- the tableau rule of H on qubit 1 -/
def ruleH1 (p : Pauli2) : Pauli2 := ⟨signFlip p.k (p.x1 && p.z1), p.x0, p.z0, p.z1, p.x1⟩

end CircuitBasedQuantumComputing
