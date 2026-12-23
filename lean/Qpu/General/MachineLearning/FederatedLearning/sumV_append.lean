import Qpu.General.MachineLearning.FederatedLearning.addV
import Qpu.General.MachineLearning.FederatedLearning.coord
import Qpu.General.MachineLearning.FederatedLearning.sumV
import Qpu.General.MachineLearning.FederatedLearning.sumZ
import Qpu.General.MachineLearning.FederatedLearning.sumZ_append
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- Aggregation is linear over concatenation: the server may aggregate in batches. -/
theorem sumV_append {d : Nat} (us vs : List (Vec d)) : sumV (us ++ vs) = addV (sumV us) (sumV vs) := by
  funext i
  show sumZ (coord i (us ++ vs)) = sumZ (coord i us) + sumZ (coord i vs)
  simp only [coord, List.map_append, sumZ_append]

end Qpu.Federated
