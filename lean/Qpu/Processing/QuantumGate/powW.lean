import Qpu.General.MlDsa.k
import Qpu.Processing.QuantumGate.Gq
import Qpu.Processing.QuantumGate.M2
import Qpu.Processing.QuantumGate.M4
import Qpu.Processing.QuantumGate.MatW
import Qpu.Processing.QuantumGate.ZW
import Qpu.Processing.QuantumGate.idW
import Qpu.Processing.QuantumGate.mmW

namespace QuantumGate
open HilbertSpace Operator
namespace ZW
namespace Qpu.Verify.Gate
namespace Gq
namespace M2
namespace M4

/-- the `k`-th power -/
def powW (a : MatW) : Nat → MatW
  | 0 => idW
  | k + 1 => mmW a (powW a k)


end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
