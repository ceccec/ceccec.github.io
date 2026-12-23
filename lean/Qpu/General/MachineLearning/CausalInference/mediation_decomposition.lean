import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.MachineLearning.CausalInference.do_consistent
import Qpu.General.MachineLearning.CausalInference.do_ordered
import Qpu.General.MlDsa.omega

namespace Qpu.CausalInference

/-- Theorem 21 (mediation decomposition). Total effect = natural direct + natural indirect effect.
It follows from counterfactual consistency applied inside the intervened models. -/
theorem mediation_decomposition {m : Scm} (h : m.ordered = true) (u : Nat → Nat) (x med y : Nat) :
    m.totalEffect u x y = m.directEffect u x med y + m.indirectEffect u x med y := by
  unfold Scm.totalEffect Scm.directEffect Scm.indirectEffect
  rw [do_consistent (do_ordered h x 1).2 u med y, do_consistent (do_ordered h x 0).2 u med y]
  omega

end Qpu.CausalInference
