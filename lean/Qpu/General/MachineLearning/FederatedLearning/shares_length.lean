import Qpu.General.MachineLearning.FederatedLearning.shares
import Qpu.Physics.HilbertSpace.Vec

namespace Qpu.Federated

theorem shares_length {d : Nat} (s : Vec d) (ms : List (Vec d)) : (shares s ms).length = ms.length + 1 := rfl

end Qpu.Federated
