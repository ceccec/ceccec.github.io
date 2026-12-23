import Qpu.General.MachineLearning.CausalInference.Study
import Qpu.General.MachineLearning.CausalInference.rd_no_overlap
import Qpu.General.Octave.c

namespace Qpu.CausalInference

/-- Theorem 30 (sharp RD has no overlap at all). -/
theorem rd_not_overlap (s : Study) {c : Nat} (hrd : s.sharpRd c) (hne : s.units ≠ []) :
    ¬ s.overlap := by
  intro ho
  obtain ⟨u, hu⟩ := List.exists_mem_of_ne_nil _ hne
  exact rd_no_overlap s hrd (s.cov u) (ho u hu)

end Qpu.CausalInference
