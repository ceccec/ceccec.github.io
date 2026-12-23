import Qpu.Physics.HilbertSpace.GI
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i
import Qpu.Physics.HilbertSpace.sumTo

namespace QuantumCommunication
open HilbertSpace Operator QuantumGate QuantumEntanglement

/-- the reduced density of qubit 2: entry (i, j) summed over the outcomes of qubits 0 and 1 -/
def reduced2 (v : Vec) (i j : Nat) : GI := sumTo 4 fun m => v (2 * m + i) * GI.conj (v (2 * m + j))


end QuantumCommunication
