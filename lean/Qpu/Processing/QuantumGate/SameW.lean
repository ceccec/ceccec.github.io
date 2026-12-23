import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Processing.QuantumGate.Gq
import Qpu.Processing.QuantumGate.M2
import Qpu.Processing.QuantumGate.M4
import Qpu.Processing.QuantumGate.MatW
import Qpu.Processing.QuantumGate.ZW

namespace QuantumGate
open HilbertSpace Operator
namespace ZW
namespace Qpu.Verify.Gate
namespace Gq
namespace M2
namespace M4

/-- two matrices agree on their four entries -/
def SameW (a b : MatW) : Prop := ∀ r, r < 2 → ∀ c, c < 2 → a r c = b r c
instance (a b : MatW) : Decidable (SameW a b) := by unfold SameW; infer_instance

end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
