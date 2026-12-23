import Qpu.Processing.CircuitBasedQuantumComputing.Pauli2
import Qpu.Processing.CircuitBasedQuantumComputing.signFlip

namespace CircuitBasedQuantumComputing
open HilbertSpace Operator QuantumGate

/-- the tableau rule of CNOT, control qubit 0, target qubit 1 -/
def ruleCNOT (p : Pauli2) : Pauli2 := ⟨signFlip p.k (p.x0 && p.z1 && (p.x1 == p.z0)), p.x0, p.z0 != p.z1, p.x1 != p.x0, p.z1⟩


end CircuitBasedQuantumComputing
