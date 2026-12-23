import Qpu.General.MachineLearning.FederatedLearning.addV
import Qpu.General.MachineLearning.FederatedLearning.subV
import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- Two clients with one pairwise mask: `(u + m) + (v − m) = u + v`. -/
theorem pairwise_mask_cancels {d : Nat} (u v m : Vec d) : addV (addV u m) (subV v m) = addV u v := by
  funext i; simp only [addV, subV]; omega

end Qpu.Federated
