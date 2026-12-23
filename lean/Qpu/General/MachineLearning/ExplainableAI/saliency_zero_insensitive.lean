import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.eval_sub_set
import Qpu.General.MachineLearning.ExplainableAI.saliency
import Qpu.General.MachineLearning.ExplainableAI.saliency_zero_iff
import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Xai

/-- **Gradient saliency**: a feature with zero saliency cannot move the output. -/
theorem saliency_zero_insensitive (m : Linear) (x : List Int) (i : Nat) (v : Int)
    (hi : i < x.length) (hs : (saliency m).getD i 0 = 0) :
    m.eval (x.set i v) = m.eval x := by
  have h := eval_sub_set m x i v hi
  rw [(saliency_zero_iff m i).mp hs, Int.zero_mul] at h
  omega

end Qpu.Xai
