import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.best_ge_score
import Qpu.General.MachineLearning.ZeroShotLearning.predict
import Qpu.General.MachineLearning.ZeroShotLearning.predict_score
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- The predicted class dominates every candidate. -/
theorem predict_is_argmax (q : Attr) {cs : List Class} {c : Class} (h : predict q cs = some c) :
    ∀ d ∈ cs, score q d ≤ score q c := by
  intro d hd
  rw [predict_score q h]
  exact best_ge_score q hd

end Qpu.ZeroShot
