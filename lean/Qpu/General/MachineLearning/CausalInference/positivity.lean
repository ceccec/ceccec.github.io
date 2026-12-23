import Qpu.General.MachineLearning.CausalInference.Study
import Qpu.General.MachineLearning.CausalInference.length_filter_partition
import Qpu.General.MlDsa.omega

namespace Qpu.CausalInference

/-- Theorem 28 (positivity). Under overlap the stratum propensity, as the count pair
`treatedIn / stratum`, is strictly between 0 and 1. -/
theorem positivity (s : Study) (ho : s.overlap) {u : Nat} (hu : u ∈ s.units) :
    0 < (s.treatedIn (s.cov u)).length ∧
    (s.treatedIn (s.cov u)).length < (s.stratum (s.cov u)).length := by
  obtain ⟨ht, hc⟩ := ho u hu
  have h1 := List.length_pos_iff.mpr ht
  have h2 := List.length_pos_iff.mpr hc
  have h3 := length_filter_partition s.treat (s.stratum (s.cov u))
  have h1' : 0 < ((s.stratum (s.cov u)).filter s.treat).length := h1
  have h2' : 0 < ((s.stratum (s.cov u)).filter (fun u => !s.treat u)).length := h2
  clear h1 h2
  show 0 < ((s.stratum (s.cov u)).filter s.treat).length ∧
    ((s.stratum (s.cov u)).filter s.treat).length < (s.stratum (s.cov u)).length
  omega

end Qpu.CausalInference
