import Qpu.General.Sha3.w

namespace Sha3

/-- The rotation offset of the `t`-th step of the (1,0) walk: the triangular number mod the lane (§3.2.2). -/
def rhoOffset (t : Nat) : Nat := ((t + _root_.seed) * (t + _root_.coins) / _root_.coins) % w

end Sha3
