import Qpu.General.Lattice.n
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

/-- Integer scalar embedded as a Gaussian integer. -/
def g (n : Int) : Gq := ⟨n, 0⟩


end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
