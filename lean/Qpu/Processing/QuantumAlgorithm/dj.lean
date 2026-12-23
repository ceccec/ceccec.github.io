import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.basis
import Qpu.Physics.Operator
import Qpu.Processing.QuantumAlgorithm.oracle
import Qpu.Processing.QuantumGate.H

namespace QuantumAlgorithm
open HilbertSpace Operator QuantumGate

/-- Deutsch–Jozsa on two qubits: Hadamards, one oracle query, Hadamards -/
def dj (f : Nat) : Vec := ap 4 (kron 2 H H) (ap 4 (oracle f) (ap 4 (kron 2 H H) (basis 0)))

end QuantumAlgorithm
