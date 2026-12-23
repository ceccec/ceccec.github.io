import Qpu.General.MachineLearning.CausalInference.Dag
import Qpu.General.MachineLearning.CausalInference.ordered_edge
import Qpu.Processing.QuantumGate.g

namespace Qpu.CausalInference

/-- Theorem 4. Causes come before effects: a parent of `v` has a smaller index. -/
theorem parents_lt {g : Dag} (h : g.ordered = true) {p v : Nat} (hp : p ∈ g.parents v) : p < v :=
  (ordered_edge h (mem_parents.mp hp)).1

end Qpu.CausalInference
