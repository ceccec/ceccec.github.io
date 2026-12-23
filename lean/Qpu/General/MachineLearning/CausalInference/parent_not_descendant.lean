import Qpu.General.MachineLearning.CausalInference.Dag
import Qpu.General.MachineLearning.CausalInference.parents_lt
import Qpu.General.MachineLearning.CausalInference.path_lt
import Qpu.General.Sha3.l
import Qpu.Processing.QuantumGate.g

namespace Qpu.CausalInference

/-- Theorem 9 (local Markov shape). A parent of `v` is never a descendant of `v`. -/
theorem parent_not_descendant {g : Dag} (h : g.ordered = true) {p v : Nat} (hp : p ∈ g.parents v)
    (l : List Nat) : g.path (v :: (l ++ [p])) = false := by
  apply Bool.eq_false_iff.mpr
  intro hpath
  have h1 := path_lt h v (l ++ [p]) hpath p (List.mem_append.mpr (Or.inr (List.mem_singleton.mpr rfl)))
  exact Nat.lt_irrefl p (Nat.lt_trans (parents_lt h hp) h1)

end Qpu.CausalInference
