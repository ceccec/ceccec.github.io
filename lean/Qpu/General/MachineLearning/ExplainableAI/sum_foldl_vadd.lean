import Qpu.General.MachineLearning.ExplainableAI.sum_vadd
import Qpu.General.MachineLearning.ExplainableAI.vadd
import Qpu.General.MlDsa.omega

namespace Qpu.Xai

theorem sum_foldl_vadd (L : List (List Nat)) (acc : List Nat) :
    (L.foldl vadd acc).sum = acc.sum + (L.map List.sum).sum := by
  induction L generalizing acc with
  | nil => simp
  | cons s ss ih => rw [List.foldl_cons, ih, sum_vadd, List.map_cons, List.sum_cons]; omega

end Qpu.Xai
