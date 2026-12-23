import Qpu.General.MachineLearning.CausalInference.Study
import Qpu.General.Octave.c

namespace Qpu.CausalInference

/-- Theorem 26 (exact matching). Under overlap every treated unit has a control unit with the
same covariate value: propensity-score style matching never fails. -/
theorem overlap_match (s : Study) (ho : s.overlap) {t : Nat} (ht : t ∈ s.treated) :
    ∃ c ∈ s.control, s.cov c = s.cov t := by
  have htu := (List.mem_filter.mp ht).1
  obtain ⟨c, hc⟩ := List.exists_mem_of_ne_nil _ (ho t htu).2
  have hc' := List.mem_filter.mp hc
  have hcs := mem_stratum.mp hc'.1
  exact ⟨c, List.mem_filter.mpr ⟨hcs.1, hc'.2⟩, hcs.2⟩

end Qpu.CausalInference
