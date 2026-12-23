import Qpu.General.MachineLearning.FederatedLearning.avgZ
import Qpu.General.MachineLearning.FederatedLearning.sumZ_bounded
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- Every element in `[lo, hi]` → the average lies in `[lo, hi]`. -/
theorem avgZ_bounded (lo hi : Int) (l : List Int) (hpos : 0 < l.length)
    (h : ∀ x ∈ l, lo ≤ x ∧ x ≤ hi) : lo ≤ avgZ l ∧ avgZ l ≤ hi := by
  have hb := sumZ_bounded lo hi l h
  have hn : (0 : Int) < (l.length : Int) := by omega
  have hne : (l.length : Int) ≠ 0 := by omega
  constructor
  · have := Int.ediv_le_ediv hn hb.1
    rwa [Int.mul_ediv_cancel lo hne] at this
  · have := Int.ediv_le_ediv hn hb.2
    rwa [Int.mul_ediv_cancel hi hne] at this

end Qpu.Federated
