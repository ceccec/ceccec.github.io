import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.best
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem best_ge_score (q : Attr) {c : Class} {cs : List Class} (h : c ∈ cs) :
    score q c ≤ best q cs := by
  induction cs with
  | nil => cases h
  | cons d ds ih =>
    simp only [best]
    rcases List.mem_cons.mp h with rfl | h'
    · exact Nat.le_max_left _ _
    · exact Nat.le_trans (ih h') (Nat.le_max_right _ _)

end Qpu.ZeroShot
