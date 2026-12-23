import Qpu.General.MachineLearning.FederatedLearning.shares
import Qpu.Physics.HilbertSpace.Vec

namespace Qpu.Federated

/-- The masks are chosen independently of the secret: the tail of the sharing never depends on `s`. -/
theorem shares_tail_independent {d : Nat} (s s' : Vec d) (ms : List (Vec d)) :
    (shares s ms).tail = (shares s' ms).tail := rfl

end Qpu.Federated
