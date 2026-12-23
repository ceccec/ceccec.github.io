import Qpu.General.MachineLearning.FederatedLearning.byzantine_median
import Qpu.General.MachineLearning.FederatedLearning.coord
import Qpu.General.MachineLearning.FederatedLearning.inBox
import Qpu.General.MachineLearning.FederatedLearning.medianV
import Qpu.General.MachineLearning.FederatedLearning.outside
import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- Federated Byzantine resilience: with at most `malicious` dishonest updates among the clients
and `3 · malicious < clients`, the coordinate-wise median is honest in every coordinate. -/
theorem byzantine_medianV {d : Nat} (us : List (Vec d)) (lo hi : Vec d) (malicious : Nat)
    (hpos : 0 < us.length) (hbad : us.countP (fun u => !inBox lo hi u) ≤ malicious)
    (hf : 3 * malicious < us.length) : ∀ i, lo i ≤ medianV us i ∧ medianV us i ≤ hi i := by
  intro i
  apply byzantine_median (coord i us) (lo i) (hi i) malicious
    (by simp only [coord, List.length_map]; exact hpos) _
    (by simp only [coord, List.length_map]; exact hf)
  simp only [coord, List.countP_map]
  refine Nat.le_trans (List.countP_mono_left ?_) hbad
  intro u _ hu
  simp only [Function.comp, outside, Bool.or_eq_true, decide_eq_true_eq] at hu
  cases hbox : inBox lo hi u with
  | false => rfl
  | true =>
    exfalso
    unfold inBox at hbox
    have h := of_decide_eq_true hbox i
    omega

end Qpu.Federated
