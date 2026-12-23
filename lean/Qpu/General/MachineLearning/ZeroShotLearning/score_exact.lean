import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.agree_self
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem score_exact (q : Attr) {c : Class} (h : c.attr = q) : score q c = q.length := by
  rw [score, h, agree_self]

end Qpu.ZeroShot
