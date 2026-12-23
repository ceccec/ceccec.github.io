import Qpu.General.MachineLearning.FederatedLearning.avgV
import Qpu.General.MachineLearning.FederatedLearning.avgZ_bounded
import Qpu.General.MachineLearning.FederatedLearning.coord
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- Coordinate-wise bounded updates average to a coordinate-wise bounded vector. -/
theorem avgV_bounded {d : Nat} (lo hi : Int) (us : List (Vec d)) (hpos : 0 < us.length) (i : Fin d)
    (h : ∀ u ∈ us, lo ≤ u i ∧ u i ≤ hi) : lo ≤ avgV us i ∧ avgV us i ≤ hi := by
  apply avgZ_bounded lo hi (coord i us) (by simp only [coord, List.length_map]; exact hpos)
  intro x hx
  simp only [coord, List.mem_map] at hx
  obtain ⟨u, hu, rfl⟩ := hx
  exact h u hu

end Qpu.Federated
