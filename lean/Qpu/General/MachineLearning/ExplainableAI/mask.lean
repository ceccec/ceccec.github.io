import Qpu.General.Sha3.b

namespace Qpu.Xai

def mask : List Bool → List Int → List Int → List Int
  | s :: ss, x :: xs, b :: bs => (if s then x else b) :: mask ss xs bs
  | [], _, _ => []
  | _ :: _, [], _ => []
  | _ :: _, _ :: _, [] => []



end Qpu.Xai
