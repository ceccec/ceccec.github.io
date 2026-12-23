import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.agree
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

/-- Two vectors agreeing with a third: the triangle inequality for Hamming distance,
written for agreement (`n - agree` is the distance). -/
theorem agree_triangle (a b c : Attr) (hab : a.length = b.length) (hbc : b.length = c.length) :
    agree a b + agree b c ≤ a.length + agree a c := by
  induction a generalizing b c with
  | nil =>
    cases b with
    | nil => cases c with
      | nil => simp [agree]
      | cons _ _ => simp at hbc
    | cons _ _ => simp at hab
  | cons x xs ih =>
    cases b with
    | nil => simp at hab
    | cons y ys =>
      cases c with
      | nil => simp at hbc
      | cons z zs =>
        simp only [List.length_cons, Nat.add_right_cancel_iff] at hab hbc
        have := ih ys zs hab hbc
        cases x <;> cases y <;> cases z <;> simp [agree] <;> omega

end Qpu.ZeroShot
