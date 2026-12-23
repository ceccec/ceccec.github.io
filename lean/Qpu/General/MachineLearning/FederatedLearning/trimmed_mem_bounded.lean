import Qpu.General.MachineLearning.FederatedLearning.sortZ
import Qpu.General.MachineLearning.FederatedLearning.sortZ_length
import Qpu.General.MachineLearning.FederatedLearning.sortZ_perm
import Qpu.General.MachineLearning.FederatedLearning.sortZ_sorted
import Qpu.General.MachineLearning.FederatedLearning.sorted_lower
import Qpu.General.MachineLearning.FederatedLearning.sorted_upper
import Qpu.General.MachineLearning.FederatedLearning.trimmed
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- Every trimmed value lies in the honest range when at most `f` values lie on either side and `2f < n`. -/
theorem trimmed_mem_bounded (l : List Int) (lo hi : Int) (f : Nat)
    (hlo : l.countP (fun x => decide (x < lo)) ≤ f) (hhi : l.countP (fun x => decide (hi < x)) ≤ f)
    (hf : 2 * f < l.length) : ∀ x ∈ trimmed f l, lo ≤ x ∧ x ≤ hi := by
  intro x hx
  have hs := sortZ_sorted l
  have hperm := sortZ_perm l
  have hlen := sortZ_length l
  obtain ⟨j, hj, rfl⟩ := List.mem_iff_getElem.mp hx
  have hj' := hj
  simp only [trimmed, List.length_take, List.length_drop, sortZ_length] at hj'
  have hjf : f + j < (sortZ l).length := by rw [hlen]; omega
  have hx' : (trimmed f l)[j] = (sortZ l)[f + j]'hjf := by
    simp only [trimmed, List.getElem_take, List.getElem_drop]
  rw [hx']
  exact ⟨sorted_lower hs lo hjf (by rw [List.Perm.countP_eq _ hperm]; omega),
    sorted_upper hs hi hjf (by rw [List.Perm.countP_eq _ hperm, hlen]; omega)⟩

end Qpu.Federated
