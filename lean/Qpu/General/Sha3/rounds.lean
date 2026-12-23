import Qpu.General.Sha3.l

namespace Sha3

/-- The number of rounds: the faces past the coins, and a coin for each lane exponent (§3.4). -/
def rounds : Nat := (_root_.faces - _root_.coins) + _root_.coins * l


end Sha3
