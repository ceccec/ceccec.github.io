import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.agree

namespace Qpu.ZeroShot

theorem agree_nil_right (a : Attr) : agree a [] = 0 := by
  cases a <;> rfl

end Qpu.ZeroShot
