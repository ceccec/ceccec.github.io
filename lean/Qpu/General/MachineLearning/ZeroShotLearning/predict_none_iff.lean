import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.predict
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem predict_none_iff (q : Attr) (cs : List Class) : predict q cs = none ↔ cs = [] := by
  cases cs with
  | nil => simp [predict]
  | cons c cs =>
    simp only [List.cons_ne_nil, iff_false]
    intro h
    simp only [predict] at h
    split at h
    · cases h
    · split at h <;> cases h

end Qpu.ZeroShot
