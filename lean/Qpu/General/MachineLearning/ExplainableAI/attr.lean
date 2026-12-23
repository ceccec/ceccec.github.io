import Qpu.General.Sha3.b
import Qpu.General.Sha3.w

namespace Qpu.Xai

def attr : List Int → List Int → List Int → List Int
  | w :: ws, x :: xs, b :: bs => w * (x - b) :: attr ws xs bs
  | [], _, _ => []
  | _ :: _, [], _ => []
  | _ :: _, _ :: _, [] => []




end Qpu.Xai
