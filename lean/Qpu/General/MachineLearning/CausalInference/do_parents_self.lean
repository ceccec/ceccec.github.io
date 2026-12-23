import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.MachineLearning.CausalInference.filter_filter_not
import Qpu.General.Octave.c

namespace Qpu.CausalInference

/-- Theorem 15. After `do(x := c)` the treatment has no parents. -/
theorem do_parents_self (m : Scm) (x c : Nat) : (m.doOp x c).parents x = [] := by
  show ((m.edges.filter (fun e => !(e.2 == x))).filter (fun e => e.2 == x)).map (·.1) = []
  rw [filter_filter_not (fun e : Nat × Nat => e.2 == x)]
  rfl

end Qpu.CausalInference
