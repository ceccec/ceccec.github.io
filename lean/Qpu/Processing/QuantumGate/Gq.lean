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

/-- Gaussian integer `re + im·i`. -/
structure Gq where
  re : Int
  im : Int
deriving DecidableEq, Repr

instance : Add Gq := ⟨Gq.add⟩
instance : Mul Gq := ⟨Gq.mul⟩


end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
