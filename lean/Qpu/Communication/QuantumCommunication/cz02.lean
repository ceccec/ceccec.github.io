import Qpu.General.Octave.c
import Qpu.Physics.Operator

namespace QuantumCommunication
open HilbertSpace Operator QuantumGate QuantumEntanglement

/-- Z on qubit 2 controlled by qubit 0 -/
def cz02 : Mat := fun r c => if r = c then (if (r / 4) % 2 = 1 ∧ r % 2 = 1 then -1 else 1) else 0


end QuantumCommunication
