import Qpu.General.Sha3.capacity
import Qpu.Processing.Verify.Uuid.totalBits
import Qpu.Processing.Verify.Uuid.versionBits

namespace HexbitChallenge
open Qpu.Verify.Uuid

/-- The handles the register addresses: 2 to the number of hexbits in a handle. -/
def capacity : Nat := 2 ^ (totalBits / versionBits)


end HexbitChallenge
