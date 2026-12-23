import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.GI
import Qpu.Physics.HilbertSpace.sumTo
import Qpu.Physics.Operator
import Qpu.Physics.QuantumEntanglement.bell

namespace QuantumEntanglement
open HilbertSpace Operator QuantumGate
namespace Qpu.Verify.Entangle

/-- the correlation ⟨Φ|A ⊗ B|Φ⟩ of the Bell state, unnormalised -/
def corr (a b : Mat) : GI := sumTo 4 fun r => GI.conj (bell r) * ap 4 (kron 2 a b) bell r

end QuantumEntanglement
end Qpu.Verify.Entangle
