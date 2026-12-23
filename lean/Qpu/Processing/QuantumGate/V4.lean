import Qpu.General.Vocabulary.e0
import Qpu.General.Vocabulary.e1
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

/-- Row of four Gaussian integers. -/
structure V4 where
  (e0 e1 e2 e3 : Gq)
deriving DecidableEq, Repr


end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
