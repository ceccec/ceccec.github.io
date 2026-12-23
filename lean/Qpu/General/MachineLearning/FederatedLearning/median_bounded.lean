import Qpu.General.MachineLearning.FederatedLearning.median
import Qpu.General.MachineLearning.FederatedLearning.median_eq_getElem
import Qpu.General.MachineLearning.FederatedLearning.sortZ
import Qpu.General.MachineLearning.FederatedLearning.sortZ_length
import Qpu.General.MachineLearning.FederatedLearning.sortZ_perm
import Qpu.General.MachineLearning.FederatedLearning.sortZ_sorted
import Qpu.General.MachineLearning.FederatedLearning.sorted_lower
import Qpu.General.MachineLearning.FederatedLearning.sorted_upper
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- Honest majority: at most `f` values below `lo`, at most `f` above `hi`, `2f < n` →
the median lies in `[lo, hi]`. -/
theorem median_bounded (l : List Int) (lo hi : Int) (f : Nat) (hpos : 0 < l.length)
    (hlo : l.countP (fun x => decide (x < lo)) ≤ f) (hhi : l.countP (fun x => decide (hi < x)) ≤ f)
    (hf : 2 * f < l.length) : lo ≤ median l ∧ median l ≤ hi := by
  have hk : l.length / 2 < (sortZ l).length := by rw [sortZ_length]; omega
  have hs := sortZ_sorted l
  have hperm := sortZ_perm l
  have hlen := sortZ_length l
  rw [median_eq_getElem l hpos]
  constructor
  · apply sorted_lower hs lo hk
    rw [List.Perm.countP_eq _ hperm]; omega
  · apply sorted_upper hs hi hk
    rw [List.Perm.countP_eq _ hperm, hlen]; omega

end Qpu.Federated
