import Qpu.General.Sha3.lfsr

namespace Sha3

/-- The bit the register emits at step `t`, the register being read a coin at a time. -/
def rcBit (t : Nat) : Nat := lfsr t % _root_.coins


end Sha3
