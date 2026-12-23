import Qpu.General.MachineLearning.ExplainableAI.blend
import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b

namespace Qpu.Xai

def ablation (f : List Int → Int) (x b : List Int) : List Int :=
  (List.range x.length).map (fun k => f (blend x b k) - f (blend x b (k + 1)))



end Qpu.Xai
