import Qpu.General.MachineLearning.CausalInference.Dag
import Qpu.Processing.QuantumGate.g

namespace Qpu.CausalInference

/-- Theorem 1. In an ordered graph every edge goes strictly up and stays below `vars`. -/
theorem ordered_edge {g : Dag} (h : g.ordered = true) {e : Nat × Nat} (he : e ∈ g.edges) :
    e.1 < e.2 ∧ e.2 < g.vars := by
  have := List.all_eq_true.mp h e he
  simpa using this

end Qpu.CausalInference
