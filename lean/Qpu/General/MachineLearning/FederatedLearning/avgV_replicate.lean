import Qpu.General.MachineLearning.FederatedLearning.avgV
import Qpu.General.MachineLearning.FederatedLearning.avgZ_replicate
import Qpu.General.MachineLearning.FederatedLearning.coord
import Qpu.General.MlDsa.k
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- Unbiasedness: averaging `k > 0` identical updates returns that update. -/
theorem avgV_replicate {d : Nat} (k : Nat) (hk : 0 < k) (u : Vec d) : avgV (List.replicate k u) = u := by
  funext i
  simp only [avgV, coord, List.map_replicate]
  exact avgZ_replicate k hk (u i)

end Qpu.Federated
