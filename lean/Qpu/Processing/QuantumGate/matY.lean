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

/-- Pauli Y over Gaussian integers. -/
def matY : M2 := ⟨g 0, ⟨0, -1⟩, ⟨0, 1⟩, g 0⟩

end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
