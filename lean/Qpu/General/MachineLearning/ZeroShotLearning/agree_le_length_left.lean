import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.agree
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

theorem agree_le_length_left (a b : Attr) : agree a b ≤ a.length := by
  induction a generalizing b with
  | nil => exact Nat.le_refl 0
  | cons x xs ih =>
    cases b with
    | nil => simp [agree]
    | cons y ys =>
      have := ih ys
      simp only [agree, List.length_cons]
      split <;> omega

end Qpu.ZeroShot
