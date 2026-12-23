import Qpu.Physics.HilbertSpace.GI
import Qpu.Processing.QuantumGate.conj

namespace HilbertSpace
namespace GI

/-- the complex conjugate -/
def conj (a : GI) : GI := ⟨a.re, -a.im⟩

end GI
end HilbertSpace
