import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- Split a pool by a seen-predicate: `(seen, unseen)`. -/
def split (isSeen : Class → Bool) (cs : List Class) : List Class × List Class :=
  (cs.filter isSeen, cs.filter (fun c => !isSeen c))









end Qpu.ZeroShot
