import Qpu.General.MachineLearning.FederatedLearning.sumZ
import Qpu.General.Sha3.b

namespace Qpu.Federated

theorem sumZ_append (a b : List Int) : sumZ (a ++ b) = sumZ a + sumZ b := by
  induction a with
  | nil => simp [sumZ]
  | cons x xs ih => simp [sumZ, ih, Int.add_assoc]

end Qpu.Federated
