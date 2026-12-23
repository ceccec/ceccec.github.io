import Qpu.General.MachineLearning.FederatedLearning.sumV
import Qpu.General.MachineLearning.FederatedLearning.zeroV
import Qpu.Physics.HilbertSpace.Vec

namespace Qpu.Federated

theorem sumV_nil {d : Nat} : sumV ([] : List (Vec d)) = zeroV := rfl

end Qpu.Federated
