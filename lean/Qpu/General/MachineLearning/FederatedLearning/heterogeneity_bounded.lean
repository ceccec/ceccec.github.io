import Qpu.General.MachineLearning.FederatedLearning.avgV
import Qpu.General.MachineLearning.FederatedLearning.clipV
import Qpu.General.MachineLearning.FederatedLearning.clipV_bounded
import Qpu.General.MachineLearning.FederatedLearning.clipped_avg_bounded
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- Heterogeneity bound (in place of a real-valued non-IID statement): every clipped update
deviates from the clipped average by at most `2c` in every coordinate. -/
theorem heterogeneity_bounded {d : Nat} (c : Nat) (us : List (Vec d)) (hpos : 0 < us.length)
    (u : Vec d) (i : Fin d) :
    -(2 * (c : Int)) ≤ clipV c u i - avgV (us.map (clipV c)) i ∧
      clipV c u i - avgV (us.map (clipV c)) i ≤ 2 * c := by
  have h1 := clipV_bounded c u i
  have h2 := clipped_avg_bounded c us hpos i
  omega

end Qpu.Federated
