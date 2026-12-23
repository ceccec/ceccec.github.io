import Qpu.General.Sha3.b
import Qpu.General.Sha3.capacity

namespace Sha3

/-- The rate of an instance of security strength `s`: what the width leaves (§4). -/
def rate (s : Nat) : Nat := b - capacity s


end Sha3
