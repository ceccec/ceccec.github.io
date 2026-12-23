import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.predict
import Qpu.General.MachineLearning.ZeroShotLearning.predict_mem
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- Tie-breaking: a head class that is at least as good as every other candidate is
the prediction. -/
theorem predict_cons_of_ge (q : Attr) {c : Class} {cs : List Class}
    (h : ∀ d ∈ cs, score q d ≤ score q c) : predict q (c :: cs) = some c := by
  simp only [predict]
  cases hp : predict q cs with
  | none => rfl
  | some d =>
    have := h d (predict_mem q hp)
    simp [Nat.not_lt.mpr this]

end Qpu.ZeroShot
