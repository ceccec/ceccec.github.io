import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

/-- Binary code of an attribute vector (little-endian). -/
def code : Attr → Nat
  | [] => 0
  | b :: bs => (if b then 1 else 0) + 2 * code bs







end Qpu.ZeroShot
