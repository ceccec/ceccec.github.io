import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.split

namespace Qpu.ZeroShot

/-- Adding a seen class to the pool leaves the unseen candidate list untouched. -/
theorem split_unseen_cons_seen (isSeen : Class → Bool) (cs : List Class) {s : Class}
    (hs : isSeen s = true) : (split isSeen (s :: cs)).2 = (split isSeen cs).2 := by
  simp [split, hs]

end Qpu.ZeroShot
