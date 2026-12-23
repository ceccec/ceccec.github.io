import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.MachineLearning.CausalInference.valueF_stable

namespace Qpu.CausalInference

/-- Theorem 13. `value` is the fuel recursion at any sufficient fuel. -/
theorem value_eq_valueF {m : Scm} (h : m.ordered = true) (u : Nat → Nat) {f v : Nat} (hf : v < f) :
    m.value u v = m.valueF u f v :=
  valueF_stable h u (v + 1) v (Nat.lt_succ_self v) f hf

end Qpu.CausalInference
