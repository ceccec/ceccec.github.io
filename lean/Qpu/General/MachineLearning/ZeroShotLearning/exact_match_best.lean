import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.best
import Qpu.General.MachineLearning.ZeroShotLearning.best_ge_score
import Qpu.General.MachineLearning.ZeroShotLearning.best_le_length
import Qpu.General.MachineLearning.ZeroShotLearning.score_exact
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem exact_match_best (q : Attr) {c : Class} {cs : List Class} (hc : c ∈ cs) (h : c.attr = q) :
    best q cs = q.length :=
  Nat.le_antisymm (best_le_length q cs) (score_exact q h ▸ best_ge_score q hc)

end Qpu.ZeroShot
