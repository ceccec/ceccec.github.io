import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.agree_lt_of_ne
import Qpu.General.MachineLearning.ZeroShotLearning.agree_self
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- Distinct vectors of equal length are separated by the class's own vector as query. -/
theorem separable {c d : Class} (hl : c.attr.length = d.attr.length) (h : c.attr ≠ d.attr) :
    score c.attr d < score c.attr c := by
  rw [score, score, agree_self]
  exact agree_lt_of_ne c.attr d.attr hl h

end Qpu.ZeroShot
