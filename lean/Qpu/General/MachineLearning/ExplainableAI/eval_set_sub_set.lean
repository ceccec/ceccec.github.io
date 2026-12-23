import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.dot_set_sub_set
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Xai

theorem eval_set_sub_set (m : Linear) (l : List Int) (i : Nat) (u v : Int)
    (hi : i < l.length) :
    m.eval (l.set i v) - m.eval (l.set i u) = m.weights.getD i 0 * (v - u) := by
  unfold Linear.eval
  have := dot_set_sub_set m.weights l i u v hi
  omega

end Qpu.Xai
