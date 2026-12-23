import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.code
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

theorem code_inj (a b : Attr) (h : a.length = b.length) (hc : code a = code b) : a = b := by
  induction a generalizing b with
  | nil => cases b with
    | nil => rfl
    | cons _ _ => simp at h
  | cons x xs ih =>
    cases b with
    | nil => simp at h
    | cons y ys =>
      simp only [List.length_cons, Nat.add_right_cancel_iff] at h
      cases x <;> cases y <;> simp [code] at hc ⊢
      · exact ih ys h (by omega)
      · omega
      · omega
      · exact ih ys h (by omega)

end Qpu.ZeroShot
