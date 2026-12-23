import Qpu.General.Octave.c
import Qpu.Physics.Operator

namespace QuantumAlgorithm
open HilbertSpace Operator QuantumGate

/-- the diffusion over four items, scaled by two: 2·(2|s⟩⟨s| − I) = J − 2·I -/
def diffusion : Mat := fun r c => if r = c then -1 else 1

end QuantumAlgorithm
