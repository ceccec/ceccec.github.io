import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Xai

/-- **Partial dependence**: `pd m x i v = f(x with xᵢ := v)`. -/
def pd (m : Linear) (x : List Int) (i : Nat) (v : Int) : Int := m.eval (x.set i v)





end Qpu.Xai
