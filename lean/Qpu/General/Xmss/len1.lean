import Qpu.General.Xmss.winternitzBits

namespace Xmss

/-- The message part of the WOTS+ chain count (§3.1.1). -/
def len1 : Nat := _root_.vertices * _root_.bits / winternitzBits

end Xmss
