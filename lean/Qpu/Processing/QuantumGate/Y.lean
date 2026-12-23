import Qpu.Physics.Operator
import Qpu.Processing.QuantumGate.Gq
import Qpu.Processing.QuantumGate.M2
import Qpu.Processing.QuantumGate.M4
import Qpu.Processing.QuantumGate.X
import Qpu.Processing.QuantumGate.Z
import Qpu.Processing.QuantumGate.ZW

namespace QuantumGate
open HilbertSpace Operator
namespace ZW
namespace Qpu.Verify.Gate
namespace Gq
namespace M2
namespace M4

/-- Pauli Y = i·X·Z -/
def Y : Mat := smul GI.i (mm 2 X Z)

end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
