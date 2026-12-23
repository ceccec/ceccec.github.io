import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

/-- Hamming agreement over the common prefix of two attribute vectors. -/
def agree : Attr → Attr → Nat
  | [], _ => 0
  | _ :: _, [] => 0
  | a :: as, b :: bs => (if a = b then 1 else 0) + agree as bs


end Qpu.ZeroShot
