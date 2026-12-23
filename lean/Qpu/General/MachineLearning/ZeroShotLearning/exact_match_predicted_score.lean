import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.exact_match_best
import Qpu.General.MachineLearning.ZeroShotLearning.predict
import Qpu.General.MachineLearning.ZeroShotLearning.predict_score
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- A class whose vector equals the query ties with the prediction at the maximum. -/
theorem exact_match_predicted_score (q : Attr) {c d : Class} {cs : List Class}
    (hc : c ∈ cs) (h : c.attr = q) (hd : predict q cs = some d) : score q d = q.length := by
  rw [predict_score q hd, exact_match_best q hc h]

end Qpu.ZeroShot
