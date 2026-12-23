import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.agree
import Qpu.General.MachineLearning.ZeroShotLearning.agree_eq_length_iff
import Qpu.General.MachineLearning.ZeroShotLearning.agree_le_length_left
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

theorem agree_lt_of_ne (a b : Attr) (h : a.length = b.length) (hne : a ≠ b) :
    agree a b < a.length := by
  have hle := agree_le_length_left a b
  have : agree a b ≠ a.length := fun h' => hne ((agree_eq_length_iff a b h).mp h')
  omega

end Qpu.ZeroShot
