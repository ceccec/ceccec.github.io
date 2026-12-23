import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.eval_sub_set
import Qpu.General.MachineLearning.ExplainableAI.getD_set_ne
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Xai

/-- **Feature interaction**: the second difference of a linear model across two
distinct features is zero (an additive model has no interactions). The sketch's
`interaction_strength < 1` is replaced by this exact statement. -/
theorem interaction_zero (m : Linear) (x : List Int) (i j : Nat) (a b : Int)
    (hj : j < x.length) (hij : i ≠ j) :
    (m.eval ((x.set i a).set j b) - m.eval (x.set i a)) -
      (m.eval (x.set j b) - m.eval x) = 0 := by
  have h1 := eval_sub_set m (x.set i a) j b (by rw [List.length_set]; exact hj)
  have h2 := eval_sub_set m x j b hj
  rw [getD_set_ne x i j a 0 hij] at h1
  omega

end Qpu.Xai
