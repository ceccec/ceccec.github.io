import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.agree
import Qpu.General.MachineLearning.ZeroShotLearning.agree_le_length_left
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

/-- Full agreement of equal-length vectors is equality. -/
theorem agree_eq_length_iff (a b : Attr) (h : a.length = b.length) :
    agree a b = a.length ↔ a = b := by
  induction a generalizing b with
  | nil => cases b with
    | nil => simp [agree]
    | cons y ys => simp at h
  | cons x xs ih =>
    cases b with
    | nil => simp at h
    | cons y ys =>
      simp only [List.length_cons, Nat.add_right_cancel_iff] at h
      have hle := agree_le_length_left xs ys
      have hiff := ih ys h
      cases x <;> cases y <;> simp [agree] <;> (try rw [← hiff]) <;> omega

end Qpu.ZeroShot
