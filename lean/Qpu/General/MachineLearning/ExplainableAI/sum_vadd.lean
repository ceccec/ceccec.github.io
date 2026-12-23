import Qpu.General.MachineLearning.ExplainableAI.vadd
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

namespace Qpu.Xai

theorem sum_vadd (u v : List Nat) : (vadd u v).sum = u.sum + v.sum := by
  induction u generalizing v with
  | nil => simp [vadd]
  | cons a as ih =>
    cases v with
    | nil => simp [vadd]
    | cons b bs => simp only [vadd, List.sum_cons, ih]; omega

end Qpu.Xai
