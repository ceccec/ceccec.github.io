import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- The best score over a candidate list (`0` on the empty list). -/
def best (q : Attr) : List Class → Nat
  | [] => 0
  | c :: cs => max (score q c) (best q cs)


end Qpu.ZeroShot
