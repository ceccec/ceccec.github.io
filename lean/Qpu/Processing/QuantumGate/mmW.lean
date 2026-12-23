import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Processing.QuantumGate.Gq
import Qpu.Processing.QuantumGate.M2
import Qpu.Processing.QuantumGate.M4
import Qpu.Processing.QuantumGate.MatW
import Qpu.Processing.QuantumGate.ZW

namespace QuantumGate
open HilbertSpace Operator
namespace ZW
namespace Qpu.Verify.Gate
namespace Gq
namespace M2
namespace M4

/-- the product of two 2 × 2 matrices -/
def mmW (a b : MatW) : MatW := fun r c => a r 0 * b 0 c + a r 1 * b 1 c

end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
