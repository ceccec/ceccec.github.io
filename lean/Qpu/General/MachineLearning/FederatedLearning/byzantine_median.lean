import Qpu.General.MachineLearning.FederatedLearning.countP_gt_le_outside
import Qpu.General.MachineLearning.FederatedLearning.countP_lt_le_outside
import Qpu.General.MachineLearning.FederatedLearning.median
import Qpu.General.MachineLearning.FederatedLearning.median_bounded
import Qpu.General.MachineLearning.FederatedLearning.outside
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- Byzantine resilience of the median: at most `malicious` values outside the honest range and
`3 · malicious < clients` → the median is honest. -/
theorem byzantine_median (l : List Int) (lo hi : Int) (malicious : Nat) (hpos : 0 < l.length)
    (hbad : l.countP (outside lo hi) ≤ malicious) (hf : 3 * malicious < l.length) :
    lo ≤ median l ∧ median l ≤ hi :=
  median_bounded l lo hi malicious hpos
    (Nat.le_trans (countP_lt_le_outside l lo hi) hbad)
    (Nat.le_trans (countP_gt_le_outside l lo hi) hbad) (by omega)

end Qpu.Federated
