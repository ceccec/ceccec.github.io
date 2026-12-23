import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.best
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem best_cons_ge (q : Attr) (c : Class) (cs : List Class) : best q cs ≤ best q (c :: cs) :=
  Nat.le_max_right _ _

end Qpu.ZeroShot
