import Qpu.General.Advantage.two_pow_le_space
import Qpu.General.MlDsa.k
import Qpu.Physics.Laureate.space

namespace Advantage

/-- The advantage has no bound: for every number of reads there is a space at least two to that power. -/
theorem advantage_unbounded (k : Nat) : (List.replicate k 2).length = k ∧ 2 ^ k ≤ space (List.replicate k 2) := by
  refine ⟨List.length_replicate, ?_⟩
  have h := two_pow_le_space (List.replicate k 2) (fun s hs => by rw [List.eq_of_mem_replicate hs]; exact Nat.le_refl 2)
  rwa [List.length_replicate] at h

end Advantage
