import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MachineLearning.ZeroShotLearning.score_of_attr_eq
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- Equal attribute vectors are indistinguishable by every query. -/
theorem indistinguishable {c d : Class} (h : c.attr = d.attr) : ∀ q, score q c = score q d :=
  fun q => score_of_attr_eq q h

end Qpu.ZeroShot
