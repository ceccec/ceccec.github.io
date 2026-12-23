import Qpu.General.MachineLearning.FederatedLearning.avgZ
import Qpu.General.MachineLearning.FederatedLearning.sumZ_replicate
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega

namespace Qpu.Federated

/-- Averaging `k > 0` copies of `x` returns `x` exactly. -/
theorem avgZ_replicate (k : Nat) (hk : 0 < k) (x : Int) : avgZ (List.replicate k x) = x := by
  unfold avgZ
  rw [sumZ_replicate, List.length_replicate]
  exact Int.mul_ediv_cancel x (by omega)

end Qpu.Federated
