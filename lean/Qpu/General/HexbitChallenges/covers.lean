import Qpu.General.HexbitChallenges.handles
import Qpu.General.HexbitChallenges.register
import Qpu.General.Sha3.capacity

namespace HexbitChallenge
open Qpu.Verify.Uuid

/-- A demand is covered when its handles hold it, leave less than one register spare, and are addressed. -/
def covers (d : Nat) : Bool :=
  decide (d ≤ handles d * register) && decide (handles d * register < d + register) && decide (handles d ≤ capacity)










end HexbitChallenge
