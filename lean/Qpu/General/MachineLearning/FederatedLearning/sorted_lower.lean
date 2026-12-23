import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- In a sorted list, if at most `k` values are below `lo`, the `k`-th value is at least `lo`. -/
theorem sorted_lower {s : List Int} (hs : s.Pairwise (· ≤ ·)) (lo : Int) {k : Nat} (hk : k < s.length)
    (hc : s.countP (fun x => decide (x < lo)) ≤ k) : lo ≤ s[k] := by
  apply Int.not_lt.mp
  intro hlt
  have hpw := List.pairwise_iff_getElem.mp hs
  have hpre : ∀ x ∈ s.take k, decide (x < lo) = true := by
    intro x hx
    obtain ⟨j, hj, rfl⟩ := List.mem_iff_getElem.mp hx
    rw [List.getElem_take]
    have hjk : j < k := by simp only [List.length_take] at hj; omega
    have := hpw j k (by omega) hk hjk
    exact decide_eq_true (by omega)
  have hlen : (s.take k).length = k := by simp only [List.length_take]; omega
  have hdecomp : s.take k ++ (s[k] :: s.drop (k + 1)) = s := by
    rw [← List.drop_eq_getElem_cons hk, List.take_append_drop]
  have hcount := List.countP_append (p := fun x => decide (x < lo)) (l₁ := s.take k)
    (l₂ := s[k] :: s.drop (k + 1))
  rw [hdecomp] at hcount
  rw [List.countP_eq_length.mpr hpre, hlen,
    List.countP_cons_of_pos (p := fun x => decide (x < lo)) (decide_eq_true hlt)] at hcount
  omega

end Qpu.Federated
