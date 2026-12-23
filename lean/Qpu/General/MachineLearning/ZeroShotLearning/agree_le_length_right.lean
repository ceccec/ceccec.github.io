import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.agree
import Qpu.General.MachineLearning.ZeroShotLearning.agree_comm
import Qpu.General.MachineLearning.ZeroShotLearning.agree_le_length_left
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

theorem agree_le_length_right (a b : Attr) : agree a b ≤ b.length := by
  rw [agree_comm]; exact agree_le_length_left b a

end Qpu.ZeroShot
