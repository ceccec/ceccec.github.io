import Qpu.General.MachineLearning.CausalInference.Dag
import Qpu.General.MachineLearning.CausalInference.ordered_edge
import Qpu.Processing.QuantumGate.g

namespace Qpu.CausalInference

/-- Theorem 10. A model with at least one edge has at least one variable. -/
theorem vars_pos_of_edge {g : Dag} (h : g.ordered = true) {e : Nat × Nat} (he : e ∈ g.edges) :
    0 < g.vars :=
  Nat.lt_of_le_of_lt (Nat.zero_le _) (ordered_edge h he).2

end Qpu.CausalInference
