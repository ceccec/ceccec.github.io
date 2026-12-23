import Qpu.General.Sha3.b
import Qpu.General.Sha3.w

namespace Qpu.Xai

/-- Keep the features in the support of the weights, baseline the rest. -/
def maskSupport : List Int → List Int → List Int → List Int
  | w :: ws, x :: xs, b :: bs => (if w = 0 then b else x) :: maskSupport ws xs bs
  | [], _, _ => []
  | _ :: _, [], _ => []
  | _ :: _, _ :: _, [] => []



end Qpu.Xai
