import Qpu.General.Octave.c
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

/-- the conjugate transpose -/
def dagW (a : MatW) : MatW := fun r c => ZW.conj (a c r)

end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
