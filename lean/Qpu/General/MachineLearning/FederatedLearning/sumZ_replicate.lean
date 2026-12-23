import Qpu.General.MachineLearning.FederatedLearning.sumZ
import Qpu.General.MachineLearning.FederatedLearning.sumZ_cons
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega

namespace Qpu.Federated

theorem sumZ_replicate (k : Nat) (x : Int) : sumZ (List.replicate k x) = x * k := by
  induction k with
  | zero => simp [sumZ]
  | succ k ih =>
    rw [List.replicate_succ, sumZ_cons, ih, Int.natCast_add, Int.natCast_one, Int.mul_add, Int.mul_one]
    omega

end Qpu.Federated
