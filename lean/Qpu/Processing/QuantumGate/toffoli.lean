import Qpu.General.Octave.c
import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.Gq
import Qpu.Processing.QuantumGate.M2
import Qpu.Processing.QuantumGate.M4
import Qpu.Processing.QuantumGate.ZW

namespace QuantumGate
open HilbertSpace Operator
namespace ZW
namespace Qpu.Verify.Gate
namespace Gq
namespace M2
namespace M4

/-- Toffoli on three qubits: the low bit flips when both high bits are set -/
def TOFFOLI : Mat := perm fun c => if c = 6 then 7 else if c = 7 then 6 else c



end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
