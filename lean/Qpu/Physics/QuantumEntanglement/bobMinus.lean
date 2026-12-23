import Qpu.General.Octave.c
import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.X
import Qpu.Processing.QuantumGate.Z

namespace QuantumEntanglement
open HilbertSpace Operator QuantumGate
namespace Qpu.Verify.Entangle

def bobMinus : Mat := fun r c => Z r c + -(X r c)

end QuantumEntanglement
end Qpu.Verify.Entangle
