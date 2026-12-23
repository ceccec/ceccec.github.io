import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.Octave.c

namespace Qpu.CausalInference

/-- Theorem 17. After `do(x := c)` the treatment takes the value `c`, whatever the noise. -/
theorem do_value_self (m : Scm) (u : Nat → Nat) (x c : Nat) : (m.doOp x c).value u x = c := by
  simp [Scm.value, Scm.valueF, Scm.doOp]

end Qpu.CausalInference
