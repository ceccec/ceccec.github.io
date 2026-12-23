import Qpu.General.MachineLearning.FederatedLearning.subV
import Qpu.General.MachineLearning.FederatedLearning.sumV
import Qpu.Physics.HilbertSpace.Vec

namespace Qpu.Federated

/-- Split a secret into `ms.length + 1` additive shares: the masks, and the secret minus their sum. -/
def shares {d : Nat} (s : Vec d) (ms : List (Vec d)) : List (Vec d) := subV s (sumV ms) :: ms







end Qpu.Federated
