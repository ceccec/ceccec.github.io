import Qpu.General.MachineLearning.CausalInference.Dag
import Qpu.General.MachineLearning.CausalInference.ordered_edge
import Qpu.Processing.QuantumGate.g

namespace Qpu.CausalInference

/-- Theorem 5. Every parent is a variable of the model (causal sufficiency of the index set). -/
theorem parents_lt_vars {g : Dag} (h : g.ordered = true) {p v : Nat} (hp : p ∈ g.parents v) :
    p < g.vars :=
  have := ordered_edge h (mem_parents.mp hp)
  Nat.lt_trans this.1 this.2

end Qpu.CausalInference
