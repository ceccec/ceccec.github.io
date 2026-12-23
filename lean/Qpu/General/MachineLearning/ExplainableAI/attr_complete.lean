import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.attr
import Qpu.General.MachineLearning.ExplainableAI.attr_sum
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

namespace Qpu.Xai

/-- **Completeness** for the model: `Σ attr = f(x) − f(baseline)`. -/
theorem attr_complete (m : Linear) (x b : List Int) (h : x.length = b.length) :
    (attr m.weights x b).sum = m.eval x - m.eval b := by
  unfold Linear.eval
  rw [attr_sum m.weights x b h]
  omega

end Qpu.Xai
