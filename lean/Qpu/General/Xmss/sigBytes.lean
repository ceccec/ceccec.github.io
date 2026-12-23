import Qpu.General.Xmss.authPathBytes
import Qpu.General.Xmss.hashBytes
import Qpu.General.Xmss.idxBytes
import Qpu.General.Xmss.wotsSigBytes

namespace Xmss

/-- The signature: the index, the randomness, the WOTS+ signature and the path (§4.1.8). -/
def sigBytes : Nat := idxBytes + hashBytes + wotsSigBytes + authPathBytes






end Xmss
