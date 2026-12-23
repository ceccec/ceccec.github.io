import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.MachineLearning.CausalInference.do_valueF_consistent

namespace Qpu.CausalInference

/-- Theorem 19 (counterfactual consistency). Intervening on `x` at the value it already takes
changes nothing: `Y_{X = X} = Y` for every variable. -/
theorem do_consistent {m : Scm} (h : m.ordered = true) (u : Nat → Nat) (x v : Nat) :
    (m.doOp x (m.value u x)).value u v = m.value u v :=
  do_valueF_consistent h u x (v + 1) v (Nat.lt_succ_self v)

end Qpu.CausalInference
