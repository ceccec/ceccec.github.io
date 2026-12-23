import Qpu.General.MachineLearning.FederatedLearning.outside
import Qpu.General.Sha3.l

namespace Qpu.Federated

theorem countP_gt_le_outside (l : List Int) (lo hi : Int) :
    l.countP (fun x => decide (hi < x)) ≤ l.countP (outside lo hi) :=
  List.countP_mono_left (fun x _ h => by simp only [outside, Bool.or_eq_true]; exact Or.inr h)

end Qpu.Federated
