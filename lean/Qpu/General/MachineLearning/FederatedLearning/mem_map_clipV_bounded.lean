import Qpu.General.MachineLearning.FederatedLearning.clipV
import Qpu.General.MachineLearning.FederatedLearning.clipZ_bounded
import Qpu.General.MachineLearning.FederatedLearning.coord
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

theorem mem_map_clipV_bounded {d : Nat} (c : Nat) (us : List (Vec d)) (i : Fin d) :
    ∀ x ∈ coord i (us.map (clipV c)), -(c : Int) ≤ x ∧ x ≤ c := by
  intro x hx
  simp only [coord, List.mem_map] at hx
  obtain ⟨v, hv, rfl⟩ := hx
  obtain ⟨u, _, rfl⟩ := hv
  exact clipZ_bounded c (u i)

end Qpu.Federated
