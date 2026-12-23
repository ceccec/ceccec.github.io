import Qpu.General.Xmss.hashBytes

namespace Xmss

/-- The public key: the root beside the seed, and the same with its identifier (§4.1.7). -/
def pkBytes : Nat := hashBytes + hashBytes

end Xmss
