import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.basis
import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.H

namespace QuantumEntanglement
open HilbertSpace Operator QuantumGate
namespace Qpu.Verify.Entangle

/-- GHZ on three qubits: Hadamard on the top qubit, then CNOT down the line -/
def ghz : Vec := ap 8 (kron 4 idm CNOT) (ap 8 (kron 2 CNOT idm) (ap 8 (kron 4 H idm) (basis 0)))



end QuantumEntanglement
end Qpu.Verify.Entangle
