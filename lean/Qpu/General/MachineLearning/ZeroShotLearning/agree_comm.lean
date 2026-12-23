import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.agree
import Qpu.General.MachineLearning.ZeroShotLearning.agree_nil_right
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

theorem agree_comm (a b : Attr) : agree a b = agree b a := by
  induction a generalizing b with
  | nil => rw [agree_nil_right]; rfl
  | cons x xs ih =>
    cases b with
    | nil => rfl
    | cons y ys => cases x <;> cases y <;> simp [agree, ih]

end Qpu.ZeroShot
