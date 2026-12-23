import Qpu.General.MachineLearning.FederatedLearning.sumV
import Qpu.General.MachineLearning.FederatedLearning.sumZ_perm
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- Aggregation is order-independent: any arrival order of the clients gives the same sum. -/
theorem sumV_perm {d : Nat} {us vs : List (Vec d)} (h : us.Perm vs) : sumV us = sumV vs := by
  funext i
  exact sumZ_perm (h.map _)

end Qpu.Federated
