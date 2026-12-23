import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.best
import Qpu.General.MachineLearning.ZeroShotLearning.predict
import Qpu.General.MachineLearning.ZeroShotLearning.predict_none_iff
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.MlDsa.omega
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- The predicted class attains the maximum score. -/
theorem predict_score (q : Attr) {cs : List Class} {c : Class} (h : predict q cs = some c) :
    score q c = best q cs := by
  induction cs generalizing c with
  | nil => simp [predict] at h
  | cons d ds ih =>
    simp only [predict] at h
    simp only [best]
    split at h
    · rename_i hp
      cases h
      have : ds = [] := (predict_none_iff q ds).mp hp
      subst this
      simp only [best]; omega
    · rename_i e hp
      have he := ih hp
      split at h
      · cases h; omega
      · cases h; omega

end Qpu.ZeroShot
