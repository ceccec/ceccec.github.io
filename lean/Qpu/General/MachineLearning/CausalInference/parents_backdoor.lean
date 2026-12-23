import Qpu.General.MachineLearning.CausalInference.Dag
import Qpu.General.MachineLearning.CausalInference.blocks
import Qpu.General.MachineLearning.CausalInference.parent_not_descendant
import Qpu.General.Sha3.l
import Qpu.General.Sha3.w
import Qpu.Processing.QuantumGate.g

namespace Qpu.CausalInference

/-- Theorem 11 (backdoor criterion). The parent set of `x` is a valid adjustment set:
it blocks every backdoor path out of `x` and contains no descendant of `x`. -/
theorem parents_backdoor {g : Dag} (h : g.ordered = true) (x : Nat) :
    (∀ p, g.backdoorPath x p → blocks (g.parents x) p) ∧
    (∀ w ∈ g.parents x, ∀ l, g.path (x :: (l ++ [w])) = false) := by
  constructor
  · intro p hp
    cases p with
    | nil => exact hp.elim
    | cons w rest => exact hp.1
  · intro w hw l
    exact parent_not_descendant h hw l

end Qpu.CausalInference
