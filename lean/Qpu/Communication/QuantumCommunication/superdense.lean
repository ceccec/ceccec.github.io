import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.Operator
import Qpu.Physics.QuantumEntanglement.bell
import Qpu.Processing.QuantumGate.H
import Qpu.Processing.Verify.Uuid.encode

namespace QuantumCommunication
open HilbertSpace Operator QuantumGate QuantumEntanglement

/-- superdense coding: Alice turns her half of the Bell pair by `encode m`, Bob decodes the pair by CNOT then Hadamard -/
def superdense (m : Nat) : Vec := ap 4 (kron 2 H idm) (ap 4 CNOT (ap 4 (kron 2 (encode m) idm) bell))



end QuantumCommunication
