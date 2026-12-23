import Qpu.General.MachineLearning.CausalInference.Study
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c

namespace Qpu.CausalInference

/-- Theorem 29 (regression discontinuity). Under sharp threshold assignment no stratum of the
running variable holds both groups: identification at the cutoff is local, not by overlap. -/
theorem rd_no_overlap (s : Study) {c : Nat} (hrd : s.sharpRd c) (k : Nat) :
    ¬ (s.treatedIn k ≠ [] ∧ s.controlIn k ≠ []) := by
  intro ⟨ht, hc⟩
  obtain ⟨t, htm⟩ := List.exists_mem_of_ne_nil _ ht
  obtain ⟨k, hkm⟩ := List.exists_mem_of_ne_nil _ hc
  have ht' := List.mem_filter.mp htm
  have hk' := List.mem_filter.mp hkm
  have hts := mem_stratum.mp ht'.1
  have hks := mem_stratum.mp hk'.1
  have h1 := hrd t hts.1
  have h2 := hrd k hks.1
  rw [ht'.2] at h1
  have hk2 : s.treat k = false := by simpa using hk'.2
  rw [hk2] at h2
  have h1' : c ≤ s.cov t := of_decide_eq_true h1.symm
  have h2' : ¬ c ≤ s.cov k := of_decide_eq_false h2.symm
  omega

end Qpu.CausalInference
