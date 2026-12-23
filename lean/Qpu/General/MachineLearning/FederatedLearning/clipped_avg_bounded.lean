import Qpu.General.MachineLearning.FederatedLearning.avgV
import Qpu.General.MachineLearning.FederatedLearning.avgZ_bounded
import Qpu.General.MachineLearning.FederatedLearning.clipV
import Qpu.General.MachineLearning.FederatedLearning.coord
import Qpu.General.MachineLearning.FederatedLearning.mem_map_clipV_bounded
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- The clipped average is bounded by the clip. -/
theorem clipped_avg_bounded {d : Nat} (c : Nat) (us : List (Vec d)) (hpos : 0 < us.length) (i : Fin d) :
    -(c : Int) ≤ avgV (us.map (clipV c)) i ∧ avgV (us.map (clipV c)) i ≤ c := by
  apply avgZ_bounded (-(c : Int)) c (coord i (us.map (clipV c)))
    (by simp only [coord, List.length_map]; exact hpos)
  exact mem_map_clipV_bounded c us i

end Qpu.Federated
