import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.X
import Qpu.Processing.QuantumGate.Z
import Qpu.Processing.Verify.Uuid.encode

namespace QuantumCommunication
open HilbertSpace Operator QuantumGate QuantumEntanglement

/-- the Pauli that writes the two classical bits `m` on qubit 0: I, X, Z, ZX -/
def encode : Nat → Mat | 0 => idm | 1 => X | 2 => Z | _ => mm 2 Z X


end QuantumCommunication
