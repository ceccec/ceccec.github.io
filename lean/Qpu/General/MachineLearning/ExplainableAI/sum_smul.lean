import Qpu.General.MlDsa.k
import Qpu.Physics.Operator

namespace Qpu.Xai

theorem sum_smul (k : Nat) (r : List Nat) : (smul k r).sum = k * r.sum := by
  unfold smul
  induction r with
  | nil => simp
  | cons a as ih => rw [List.map_cons, List.sum_cons, List.sum_cons, ih, Nat.mul_add]

end Qpu.Xai
