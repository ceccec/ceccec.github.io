import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.predict
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.MachineLearning.ZeroShotLearning.split_unseen_cons_seen
import Qpu.General.MlKem.q

namespace Qpu.ZeroShot

/-- Zero-shot prediction over the unseen classes is unchanged by adding a seen class. -/
theorem predict_unseen_cons_seen (isSeen : Class → Bool) (q : Attr) (cs : List Class) {s : Class}
    (hs : isSeen s = true) :
    predict q (split isSeen (s :: cs)).2 = predict q (split isSeen cs).2 := by
  rw [split_unseen_cons_seen isSeen cs hs]

end Qpu.ZeroShot
