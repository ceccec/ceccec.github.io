import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.Octave.c

namespace Qpu.CausalInference

/-- Theorem 14. The intervened model keeps the variables and stays ordered: the mutilated graph
is a DAG on the same variables (identification lives in a DAG). -/
theorem do_ordered {m : Scm} (h : m.ordered = true) (x c : Nat) :
    (m.doOp x c).vars = m.vars ∧ (m.doOp x c).ordered = true := by
  refine ⟨rfl, ?_⟩
  apply List.all_eq_true.mpr
  intro e he
  have he' := (List.mem_filter.mp he).1
  exact List.all_eq_true.mp h e he'

end Qpu.CausalInference
