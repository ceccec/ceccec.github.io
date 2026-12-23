import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.best
import Qpu.General.MachineLearning.ZeroShotLearning.predict_exists
import Qpu.General.MachineLearning.ZeroShotLearning.predict_mem
import Qpu.General.MachineLearning.ZeroShotLearning.predict_score
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- The maximum is attained by some candidate whenever there is one. -/
theorem best_attained (q : Attr) {cs : List Class} (h : cs ≠ []) :
    ∃ c ∈ cs, score q c = best q cs := by
  obtain ⟨c, hc⟩ := predict_exists q h
  exact ⟨c, predict_mem q hc, predict_score q hc⟩

end Qpu.ZeroShot
