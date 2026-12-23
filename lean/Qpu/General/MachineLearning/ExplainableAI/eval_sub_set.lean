import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.dot_sub_set
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Xai

/-- **Occlusion sensitivity** of feature `i` with occluding value `v`: exactly the
attribution of that feature against the baseline value `v`. With `v = 0` this is
the sketch's "importance decrease" of permutation importance. -/
theorem eval_sub_set (m : Linear) (l : List Int) (i : Nat) (v : Int) (hi : i < l.length) :
    m.eval l - m.eval (l.set i v) = m.weights.getD i 0 * (l.getD i 0 - v) := by
  unfold Linear.eval
  have := dot_sub_set m.weights l i v hi
  omega

end Qpu.Xai
