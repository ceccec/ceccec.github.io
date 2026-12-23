import Qpu.Physics.HilbertSpace.GI
import Qpu.Physics.QuantumEntanglement.bobMinus
import Qpu.Physics.QuantumEntanglement.bobPlus
import Qpu.Physics.QuantumEntanglement.corr
import Qpu.Processing.QuantumGate.X
import Qpu.Processing.QuantumGate.Z

namespace QuantumEntanglement
open HilbertSpace Operator QuantumGate
namespace Qpu.Verify.Entangle

/-- the CHSH sum of the Bell state, with Bell's norm ⟨Φ|Φ⟩ = 2 and Bob's scale √2 left in -/
def chshBell : GI := corr Z bobPlus + corr Z bobMinus + corr X bobPlus + -(corr X bobMinus)



end QuantumEntanglement
end Qpu.Verify.Entangle
