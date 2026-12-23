import Qpu.General.Sha3.w
import Qpu.Processing.QuantumGate.dot

namespace Qpu.Xai

/-- Inner product over the common prefix (extra entries on either side are ignored). -/
def dot : List Int → List Int → Int
  | w :: ws, x :: xs => w * x + dot ws xs
  | [], _ => 0
  | _ :: _, [] => 0


end Qpu.Xai
