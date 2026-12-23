import Qpu.General.MachineLearning.CausalInference.Study
import Qpu.General.Octave.c

namespace Qpu.CausalInference

/-- Theorem 27 (common support). A nonempty study with overlap has both a treated and a control
group. -/
theorem common_support (s : Study) (ho : s.overlap) (hne : s.units ≠ []) :
    s.treated ≠ [] ∧ s.control ≠ [] := by
  obtain ⟨u, hu⟩ := List.exists_mem_of_ne_nil _ hne
  obtain ⟨ht, hc⟩ := ho u hu
  obtain ⟨t, htm⟩ := List.exists_mem_of_ne_nil _ ht
  obtain ⟨c, hcm⟩ := List.exists_mem_of_ne_nil _ hc
  have ht' := List.mem_filter.mp htm
  have hc' := List.mem_filter.mp hcm
  constructor
  · exact List.ne_nil_of_mem (List.mem_filter.mpr ⟨(mem_stratum.mp ht'.1).1, ht'.2⟩)
  · exact List.ne_nil_of_mem (List.mem_filter.mpr ⟨(mem_stratum.mp hc'.1).1, hc'.2⟩)

end Qpu.CausalInference
