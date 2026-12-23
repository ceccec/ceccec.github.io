import Qpu.General.Octave.c
import Qpu.Physics.Operator

namespace QuantumAlgorithm
open HilbertSpace Operator QuantumGate

/-- the oracle marking item `m` -/
def mark (m : Nat) : Mat := fun r c => if r = c then (if r = m then -1 else 1) else 0

end QuantumAlgorithm
