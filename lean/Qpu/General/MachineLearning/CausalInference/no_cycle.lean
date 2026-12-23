import Qpu.General.MachineLearning.CausalInference.Dag
import Qpu.General.MachineLearning.CausalInference.path_lt
import Qpu.General.Sha3.l
import Qpu.Processing.QuantumGate.g

namespace Qpu.CausalInference

/-- Theorem 8. An ordered graph is acyclic: no directed path returns to its start. -/
theorem no_cycle {g : Dag} (h : g.ordered = true) (a : Nat) (l : List Nat) :
    g.path (a :: (l ++ [a])) = false := by
  apply Bool.eq_false_iff.mpr
  intro hp
  exact Nat.lt_irrefl a
    (path_lt h a (l ++ [a]) hp a (List.mem_append.mpr (Or.inr (List.mem_singleton.mpr rfl))))

end Qpu.CausalInference
