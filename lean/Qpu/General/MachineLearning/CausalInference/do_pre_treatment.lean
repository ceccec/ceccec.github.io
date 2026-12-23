import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.MachineLearning.CausalInference.do_valueF_pre
import Qpu.General.Octave.c

namespace Qpu.CausalInference

/-- Theorem 18 (no interference backwards). A pre-treatment variable `v < x` is unaffected by
`do(x := c)`. -/
theorem do_pre_treatment {m : Scm} (h : m.ordered = true) (u : Nat → Nat) {x v : Nat} (hv : v < x)
    (c : Nat) : (m.doOp x c).value u v = m.value u v :=
  do_valueF_pre h u x c (v + 1) v hv

end Qpu.CausalInference
