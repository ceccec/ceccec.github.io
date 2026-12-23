import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.MachineLearning.CausalInference.filter_filter_ne
import Qpu.General.Octave.c

namespace Qpu.CausalInference

/-- Theorem 16. `do(x := c)` leaves the parents of every other variable alone. -/
theorem do_parents_ne (m : Scm) {x v : Nat} (hvx : v ≠ x) (c : Nat) :
    (m.doOp x c).parents v = m.parents v := by
  show ((m.edges.filter (fun e => !(e.2 == x))).filter (fun e => e.2 == v)).map (·.1) =
    (m.edges.filter (fun e => e.2 == v)).map (·.1)
  rw [filter_filter_ne hvx]

end Qpu.CausalInference
