import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.best
import Qpu.General.MachineLearning.ZeroShotLearning.best_ge_score
import Qpu.General.MachineLearning.ZeroShotLearning.predict
import Qpu.General.MachineLearning.ZeroShotLearning.predict_cons_of_ge
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- A new class scoring strictly above the pool's best is predicted. -/
theorem predict_cons_of_gt (q : Attr) {c : Class} {cs : List Class}
    (h : best q cs < score q c) : predict q (c :: cs) = some c :=
  predict_cons_of_ge q (fun _ hd => Nat.le_of_lt (Nat.lt_of_le_of_lt (best_ge_score q hd) h))

end Qpu.ZeroShot
