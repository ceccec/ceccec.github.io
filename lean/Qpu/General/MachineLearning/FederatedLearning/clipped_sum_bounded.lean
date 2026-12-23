import Qpu.General.MachineLearning.FederatedLearning.clipV
import Qpu.General.MachineLearning.FederatedLearning.coord
import Qpu.General.MachineLearning.FederatedLearning.mem_map_clipV_bounded
import Qpu.General.MachineLearning.FederatedLearning.sumV
import Qpu.General.MachineLearning.FederatedLearning.sumZ_bounded
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- The aggregate of `n` clipped updates lies in `[-c·n, c·n]`, in every coordinate. -/
theorem clipped_sum_bounded {d : Nat} (c : Nat) (us : List (Vec d)) (i : Fin d) :
    -((c : Int) * us.length) ≤ sumV (us.map (clipV c)) i ∧
      sumV (us.map (clipV c)) i ≤ (c : Int) * us.length := by
  have h := sumZ_bounded (-(c : Int)) c _ (mem_map_clipV_bounded c us i)
  simp only [coord, List.length_map] at h
  rw [Int.neg_mul] at h
  exact h

end Qpu.Federated
