import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.predict
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem predict_mem (q : Attr) {cs : List Class} {c : Class} (h : predict q cs = some c) : c ∈ cs := by
  induction cs generalizing c with
  | nil => simp [predict] at h
  | cons d ds ih =>
    simp only [predict] at h
    split at h
    · cases h; exact List.mem_cons_self
    · rename_i e hp
      split at h
      · cases h; exact List.mem_cons_of_mem d (ih hp)
      · cases h; exact List.mem_cons_self

end Qpu.ZeroShot
