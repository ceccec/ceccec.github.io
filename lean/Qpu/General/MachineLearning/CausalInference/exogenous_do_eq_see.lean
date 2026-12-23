import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.MachineLearning.CausalInference.do_valueF_exogenous
import Qpu.General.Octave.c
import Qpu.General.Sha3.w

namespace Qpu.CausalInference

/-- Theorem 20 (no unmeasured confounding ⇒ identification). When the treatment is exogenous,
intervening equals observing: `do(x := c)` gives the same values as a noise draw with `x`'s
coin set to `c`. No ordering hypothesis is needed. -/
theorem exogenous_do_eq_see (m : Scm) (u : Nat → Nat) {x : Nat}
    (hx : m.exogenous x) (c v : Nat) :
    (m.doOp x c).value u v = m.value (fun w => if w = x then c else u w) v :=
  do_valueF_exogenous m u hx c (v + 1) v

end Qpu.CausalInference
