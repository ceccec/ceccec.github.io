import Qpu.General.MachineLearning.ExplainableAI.Attention
import Qpu.General.MachineLearning.ExplainableAI.sum_replicate_nat
import Qpu.General.MlDsa.k

namespace Qpu.Xai

/-- **Uniform attention** over `len` positions, each weight `k`, total `len * k`. -/
def uniform (len k : Nat) : Attention (len * k) := ⟨List.replicate len k, sum_replicate_nat len k⟩



end Qpu.Xai
