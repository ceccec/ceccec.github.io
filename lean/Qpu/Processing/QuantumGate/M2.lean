import Qpu.Processing.QuantumGate.Gq
import Qpu.Processing.QuantumGate.M4
import Qpu.Processing.QuantumGate.ZW

namespace QuantumGate
open HilbertSpace Operator
namespace ZW
namespace Qpu.Verify.Gate
namespace Gq
namespace M2
namespace M4

/-- 2×2 matrix over `Gq`, row-major. -/
structure M2 where
  (a00 a01 a10 a11 : Gq)
deriving DecidableEq, Repr

instance : Mul M2 := ⟨M2.mul⟩


end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
