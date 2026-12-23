import Qpu.Processing.QuantumGate.Gq
import Qpu.Processing.QuantumGate.M2
import Qpu.Processing.QuantumGate.M4
import Qpu.Processing.QuantumGate.ZW
import Qpu.Processing.QuantumGate.g

namespace QuantumGate
open HilbertSpace Operator
namespace ZW
namespace Qpu.Verify.Gate
namespace Gq
namespace M2
namespace M4

/-- Phase gate S = diag(1, i). -/
def matS : M2 := ⟨g 1, g 0, g 0, ⟨0, 1⟩⟩



end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
