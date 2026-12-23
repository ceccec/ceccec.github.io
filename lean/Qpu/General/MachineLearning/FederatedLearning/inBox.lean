import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- An update is honest when every coordinate lies in the box `[lo i, hi i]`. -/
def inBox {d : Nat} (lo hi u : Vec d) : Bool := decide (∀ i, lo i ≤ u i ∧ u i ≤ hi i)





end Qpu.Federated
