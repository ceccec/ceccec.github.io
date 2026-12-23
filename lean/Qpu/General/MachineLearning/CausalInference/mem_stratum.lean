import Qpu.General.MachineLearning.CausalInference.Study
import Qpu.General.MlDsa.k

namespace Qpu.CausalInference

theorem mem_stratum {s : Study} {u k : Nat} : u ∈ s.stratum k ↔ u ∈ s.units ∧ s.cov u = k := by
  simp [Study.stratum, List.mem_filter]

end Qpu.CausalInference
