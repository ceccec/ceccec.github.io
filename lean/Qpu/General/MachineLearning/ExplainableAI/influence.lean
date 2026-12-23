import Qpu.General.MachineLearning.ExplainableAI.Linear

namespace Qpu.Xai

/-- Influence of training sample `j` on a kernel/sum predictor `Σ kⱼ yⱼ`. -/
def influence (m : Linear) (y : List Int) (j : Nat) : Int := m.weights.getD j 0 * y.getD j 0




end Qpu.Xai
