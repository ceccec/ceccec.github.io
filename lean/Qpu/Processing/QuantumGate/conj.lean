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

/-- the complex conjugate: ω̄ = ω⁻¹ = −ω³ -/
def conj (x : ZW) : ZW := ⟨x.a0, -x.a3, -x.a2, -x.a1⟩

end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
