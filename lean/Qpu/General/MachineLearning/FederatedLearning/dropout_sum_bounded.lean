import Qpu.General.MachineLearning.FederatedLearning.clipV
import Qpu.General.MachineLearning.FederatedLearning.clipped_sum_bounded
import Qpu.General.MachineLearning.FederatedLearning.sumV
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- Dropout: aggregating any sub-list of active clients keeps the bound of the full cohort. -/
theorem dropout_sum_bounded {d : Nat} (c : Nat) (us active : List (Vec d)) (hsub : active.Sublist us)
    (i : Fin d) :
    -((c : Int) * us.length) ≤ sumV (active.map (clipV c)) i ∧
      sumV (active.map (clipV c)) i ≤ (c : Int) * us.length := by
  have h := clipped_sum_bounded c active i
  have hle : (c : Int) * active.length ≤ (c : Int) * us.length :=
    Int.mul_le_mul_of_nonneg_left (by have := hsub.length_le; omega) (by omega)
  omega

end Qpu.Federated
