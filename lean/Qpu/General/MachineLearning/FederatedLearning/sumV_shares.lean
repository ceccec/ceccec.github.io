import Qpu.General.MachineLearning.FederatedLearning.coord
import Qpu.General.MachineLearning.FederatedLearning.shares
import Qpu.General.MachineLearning.FederatedLearning.subV
import Qpu.General.MachineLearning.FederatedLearning.sumV
import Qpu.General.MachineLearning.FederatedLearning.sumZ_cons
import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- The shares sum back to the secret. -/
theorem sumV_shares {d : Nat} (s : Vec d) (ms : List (Vec d)) : sumV (shares s ms) = s := by
  funext i
  simp only [sumV, coord, shares, List.map_cons, sumZ_cons, subV]
  omega

end Qpu.Federated
