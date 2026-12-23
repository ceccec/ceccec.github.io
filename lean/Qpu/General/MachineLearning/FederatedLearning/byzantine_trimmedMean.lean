import Qpu.General.MachineLearning.FederatedLearning.countP_gt_le_outside
import Qpu.General.MachineLearning.FederatedLearning.countP_lt_le_outside
import Qpu.General.MachineLearning.FederatedLearning.outside
import Qpu.General.MachineLearning.FederatedLearning.trimmedMean
import Qpu.General.MachineLearning.FederatedLearning.trimmedMean_bounded
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- Byzantine resilience of the trimmed mean under the same explicit bound. -/
theorem byzantine_trimmedMean (l : List Int) (lo hi : Int) (malicious : Nat)
    (hbad : l.countP (outside lo hi) ≤ malicious) (hf : 3 * malicious < l.length) :
    lo ≤ trimmedMean malicious l ∧ trimmedMean malicious l ≤ hi :=
  trimmedMean_bounded l lo hi malicious
    (Nat.le_trans (countP_lt_le_outside l lo hi) hbad)
    (Nat.le_trans (countP_gt_le_outside l lo hi) hbad) (by omega)

end Qpu.Federated
