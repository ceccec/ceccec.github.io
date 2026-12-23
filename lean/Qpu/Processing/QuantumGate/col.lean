import Qpu.Processing.QuantumGate.Gq
import Qpu.Processing.QuantumGate.M2
import Qpu.Processing.QuantumGate.M4
import Qpu.Processing.QuantumGate.V4
import Qpu.Processing.QuantumGate.ZW

namespace QuantumGate
open HilbertSpace Operator
namespace ZW
namespace Qpu.Verify.Gate
namespace Gq
namespace M2
namespace M4

/-- Column `i` of `B`, read off the rows. -/
def col (B : M4) : Nat → V4
  | 0 => ⟨B.r0.e0, B.r1.e0, B.r2.e0, B.r3.e0⟩
  | 1 => ⟨B.r0.e1, B.r1.e1, B.r2.e1, B.r3.e1⟩
  | 2 => ⟨B.r0.e2, B.r1.e2, B.r2.e2, B.r3.e2⟩
  | _ => ⟨B.r0.e3, B.r1.e3, B.r2.e3, B.r3.e3⟩


end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
