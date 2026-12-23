import Qpu.General.Sha3.w

namespace Sha3

/-- The permutation width: the square of the register's rank and coins, in lanes (§3.1). -/
def b : Nat := (_root_.n + _root_.coins) * (_root_.n + _root_.coins) * w

end Sha3
