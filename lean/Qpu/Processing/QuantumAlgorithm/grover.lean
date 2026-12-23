import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.basis
import Qpu.Physics.Operator
import Qpu.Processing.QuantumAlgorithm.diffusion
import Qpu.Processing.QuantumAlgorithm.mark
import Qpu.Processing.QuantumGate.H

namespace QuantumAlgorithm
open HilbertSpace Operator QuantumGate

/-- Grover over four items: the uniform state, one oracle query, one diffusion -/
def grover (m : Nat) : Vec := ap 4 diffusion (ap 4 (mark m) (ap 4 (kron 2 H H) (basis 0)))



end QuantumAlgorithm
