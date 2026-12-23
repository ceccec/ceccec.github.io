import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem score_of_attr_eq (q : Attr) {c d : Class} (h : c.attr = d.attr) : score q c = score q d := by
  simp [score, h]

end Qpu.ZeroShot
