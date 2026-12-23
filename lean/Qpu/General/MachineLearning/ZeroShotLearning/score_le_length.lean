import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.agree_le_length_left
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem score_le_length (q : Attr) (c : Class) : score q c ≤ q.length :=
  agree_le_length_left q c.attr

end Qpu.ZeroShot
