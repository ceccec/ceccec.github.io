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

/-- CNOT, qubit 0 controlling qubit 1. -/
def cnot : M4 :=
  ⟨⟨g 1, g 0, g 0, g 0⟩,
   ⟨g 0, g 1, g 0, g 0⟩,
   ⟨g 0, g 0, g 0, g 1⟩,
   ⟨g 0, g 0, g 1, g 0⟩⟩


end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
