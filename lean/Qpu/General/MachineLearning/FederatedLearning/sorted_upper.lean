import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- In a sorted list of length `n`, if at most `n − 1 − k` values exceed `hi`, the `k`-th value is at most `hi`. -/
theorem sorted_upper {s : List Int} (hs : s.Pairwise (· ≤ ·)) (hi : Int) {k : Nat} (hk : k < s.length)
    (hc : s.countP (fun x => decide (hi < x)) ≤ s.length - 1 - k) : s[k] ≤ hi := by
  apply Int.not_lt.mp
  intro hlt
  have hpw := List.pairwise_iff_getElem.mp hs
  have hsuf : ∀ x ∈ s.drop (k + 1), decide (hi < x) = true := by
    intro x hx
    obtain ⟨j, hj, rfl⟩ := List.mem_iff_getElem.mp hx
    rw [List.getElem_drop]
    have hj' : k + 1 + j < s.length := by simp only [List.length_drop] at hj; omega
    have := hpw k (k + 1 + j) hk hj' (by omega)
    exact decide_eq_true (by omega)
  have hlen : (s.drop (k + 1)).length = s.length - (k + 1) := List.length_drop
  have hdecomp : s.take k ++ (s[k] :: s.drop (k + 1)) = s := by
    rw [← List.drop_eq_getElem_cons hk, List.take_append_drop]
  have hcount := List.countP_append (p := fun x => decide (hi < x)) (l₁ := s.take k)
    (l₂ := s[k] :: s.drop (k + 1))
  rw [hdecomp] at hcount
  rw [List.countP_cons_of_pos (p := fun x => decide (hi < x)) (decide_eq_true hlt),
    List.countP_eq_length.mpr hsuf, hlen] at hcount
  omega

end Qpu.Federated
