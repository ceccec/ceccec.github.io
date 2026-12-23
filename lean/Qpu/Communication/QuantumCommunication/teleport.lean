import Qpu.Communication.QuantumCommunication.cz02
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.basis
import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.H

namespace QuantumCommunication
open HilbertSpace Operator QuantumGate QuantumEntanglement

/-- the teleportation circuit on the basis input `b` of qubit 0 -/
def teleport (b : Nat) : Vec :=
  let bellPair := ap 8 (kron 4 idm CNOT) (ap 8 (kron 4 idm (kron 2 H idm)) (basis (4 * b)))
  let sent := ap 8 (kron 4 H idm) (ap 8 (kron 2 CNOT idm) bellPair)
  ap 8 cz02 (ap 8 (kron 4 idm CNOT) sent)




end QuantumCommunication
