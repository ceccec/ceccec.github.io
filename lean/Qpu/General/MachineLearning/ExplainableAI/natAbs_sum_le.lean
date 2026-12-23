import Qpu.General.Sha3.l

namespace Qpu.Xai

theorem natAbs_sum_le (l : List Int) : l.sum.natAbs ≤ (l.map Int.natAbs).sum := by
  induction l with
  | nil => simp
  | cons a as ih =>
    rw [List.sum_cons, List.map_cons, List.sum_cons]
    exact Nat.le_trans (Int.natAbs_add_le a as.sum) (Nat.add_le_add_left ih _)

end Qpu.Xai
