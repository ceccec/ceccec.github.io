import Qpu.General.Sha3.l
import Qpu.General.Sha3.rcBit
import Qpu.Physics.HilbertSpace.i

namespace Sha3

/-- The round constant of round `i`: the emitted bits at the lane positions `2 ^ j - 1` (§3.2.5). -/
def roundConstant (i : Nat) : Nat :=
  (List.range (l + 1)).foldl (fun acc j => acc + rcBit (j + 7 * i) * 2 ^ (2 ^ j - 1)) 0







end Sha3
