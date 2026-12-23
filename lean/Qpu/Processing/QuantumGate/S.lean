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

/-- the phase gate S = diag(1, i) -/
def S : Mat := fun r c => if r = c then (if r = 0 then 1 else GI.i) else 0

end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
