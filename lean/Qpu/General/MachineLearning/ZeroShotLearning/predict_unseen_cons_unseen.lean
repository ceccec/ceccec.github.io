import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.best
import Qpu.General.MachineLearning.ZeroShotLearning.predict
import Qpu.General.MachineLearning.ZeroShotLearning.predict_cons_of_gt
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.MlKem.q

namespace Qpu.ZeroShot

/-- Adding an unseen class with a strictly better score changes the prediction to it. -/
theorem predict_unseen_cons_unseen (isSeen : Class → Bool) (q : Attr) (cs : List Class) {u : Class}
    (hu : isSeen u = false) (h : best q (split isSeen cs).2 < score q u) :
    predict q (split isSeen (u :: cs)).2 = some u := by
  have : (split isSeen (u :: cs)).2 = u :: (split isSeen cs).2 := by
    simp [split, hu]
  rw [this]
  exact predict_cons_of_gt q h

end Qpu.ZeroShot
