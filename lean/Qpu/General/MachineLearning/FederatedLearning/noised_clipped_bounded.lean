import Qpu.General.MachineLearning.FederatedLearning.clipV
import Qpu.General.MachineLearning.FederatedLearning.clipped_sum_bounded
import Qpu.General.MachineLearning.FederatedLearning.sumV
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- The noised clipped aggregate lies in `[-(c·n + b), c·n + b]`. -/
theorem noised_clipped_bounded {d : Nat} (c b : Nat) (us : List (Vec d)) (i : Fin d) (e : Int)
    (he : -(b : Int) ≤ e ∧ e ≤ b) :
    -((c : Int) * us.length + b) ≤ sumV (us.map (clipV c)) i + e ∧
      sumV (us.map (clipV c)) i + e ≤ (c : Int) * us.length + b := by
  have := clipped_sum_bounded c us i
  omega

end Qpu.Federated
