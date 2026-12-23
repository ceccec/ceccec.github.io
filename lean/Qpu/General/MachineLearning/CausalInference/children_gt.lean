import Qpu.General.MachineLearning.CausalInference.Dag
import Qpu.General.MachineLearning.CausalInference.ordered_edge
import Qpu.General.Octave.c
import Qpu.Processing.QuantumGate.g

namespace Qpu.CausalInference

/-- Theorem 6. Effects come after causes: a child of `v` has a larger index. -/
theorem children_gt {g : Dag} (h : g.ordered = true) {c v : Nat} (hc : c ∈ g.children v) : v < c :=
  (ordered_edge h (mem_children.mp hc)).1

end Qpu.CausalInference
