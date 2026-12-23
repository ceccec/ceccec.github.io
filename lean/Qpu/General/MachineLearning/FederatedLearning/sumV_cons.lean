import Qpu.General.MachineLearning.FederatedLearning.addV
import Qpu.General.MachineLearning.FederatedLearning.sumV
import Qpu.Physics.HilbertSpace.Vec

namespace Qpu.Federated

theorem sumV_cons {d : Nat} (u : Vec d) (us : List (Vec d)) : sumV (u :: us) = addV u (sumV us) := rfl

end Qpu.Federated
