import Qpu.Processing.CircuitBasedQuantumComputing.Pauli2
import Qpu.Processing.CircuitBasedQuantumComputing.signFlip

namespace CircuitBasedQuantumComputing
open HilbertSpace Operator QuantumGate

/-- the tableau rule of S on qubit 0 -/
def ruleS0 (p : Pauli2) : Pauli2 := ⟨signFlip p.k (p.x0 && p.z0), p.x0, p.z0 != p.x0, p.x1, p.z1⟩

end CircuitBasedQuantumComputing
