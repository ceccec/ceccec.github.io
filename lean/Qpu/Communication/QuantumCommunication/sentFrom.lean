import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.H

namespace QuantumCommunication
open HilbertSpace Operator QuantumGate QuantumEntanglement

/-- the state of qubits 0 and 1 entangled with the Bell pair and turned, before any correction, for the input `v` of qubit 0 -/
def sentFrom (v : Vec) : Vec :=
  let input : Vec := fun r => if r % 4 = 0 then v (r / 4) else 0
  let bellPair := ap 8 (kron 4 idm CNOT) (ap 8 (kron 4 idm (kron 2 H idm)) input)
  ap 8 (kron 4 H idm) (ap 8 (kron 2 CNOT idm) bellPair)


end QuantumCommunication
