import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.basis
import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.H

namespace QuantumEntanglement
open HilbertSpace Operator QuantumGate
namespace Qpu.Verify.Entangle

/-- Bell: Hadamard on the high qubit of |00⟩, then CNOT -/
def bell : Vec := ap 4 CNOT (ap 4 (kron 2 H idm) (basis 0))



end QuantumEntanglement
end Qpu.Verify.Entangle
