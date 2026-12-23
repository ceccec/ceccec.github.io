import Qpu.General.MachineLearning.ExplainableAI.igRiemann
import Qpu.General.MachineLearning.ExplainableAI.sum_replicate_int
import Qpu.General.MlDsa.omega

namespace Qpu.Xai

/-- **Integrated gradients** for a linear model: averaging the Riemann sum over
`steps > 0` steps returns the attribution exactly, independent of `steps`.
(The sketch's `path_integral = 1/steps` is replaced by this exact statement.) -/
theorem integrated_gradients_linear (steps : Nat) (hs : 0 < steps) (a : Int) :
    (igRiemann steps a).sum / (steps : Int) = a := by
  unfold igRiemann
  rw [sum_replicate_int, Int.mul_comm]
  exact Int.mul_ediv_cancel a (by omega)

end Qpu.Xai
