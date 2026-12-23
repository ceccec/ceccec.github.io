import Qpu.General.MachineLearning.FederatedLearning.secureAggregate
import Qpu.General.MachineLearning.FederatedLearning.sumV
import Qpu.General.MachineLearning.FederatedLearning.sumV_append
import Qpu.General.MachineLearning.FederatedLearning.sumV_cons
import Qpu.General.MachineLearning.FederatedLearning.sumV_shares
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.Vec

namespace Qpu.Federated

/-- Correctness of secure aggregation: the sum of all shares is the sum of the secrets. -/
theorem secureAggregate_eq {d : Nat} (cs : List (Vec d × List (Vec d))) :
    secureAggregate cs = sumV (cs.map Prod.fst) := by
  induction cs with
  | nil => rfl
  | cons c cs ih =>
    simp only [secureAggregate] at ih ⊢
    rw [List.flatMap_cons, sumV_append, sumV_shares, ih, List.map_cons, sumV_cons]

end Qpu.Federated
