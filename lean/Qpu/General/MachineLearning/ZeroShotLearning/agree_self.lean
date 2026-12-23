import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.agree

namespace Qpu.ZeroShot

theorem agree_self (a : Attr) : agree a a = a.length := by
  induction a with
  | nil => rfl
  | cons x xs ih => simp [agree, ih, Nat.add_comm]

end Qpu.ZeroShot
