import Qpu.Processing.QuantumGate.Gq
import Qpu.Processing.QuantumGate.M2
import Qpu.Processing.QuantumGate.V4
import Qpu.Processing.QuantumGate.ZW

namespace QuantumGate
open HilbertSpace Operator
namespace ZW
namespace Qpu.Verify.Gate
namespace Gq
namespace M2
namespace M4

/-- 4×4 matrix over `Gq` as four rows — the two-qubit gate arena. -/
structure M4 where
  (r0 r1 r2 r3 : V4)
deriving DecidableEq, Repr

instance : Mul M4 := ⟨M4.mul⟩


end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
