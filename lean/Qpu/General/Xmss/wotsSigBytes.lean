import Qpu.General.Xmss.hashBytes
import Qpu.Information.Qubit.chains

namespace Xmss

/-- A WOTS+ signature: one hash per chain (§3.1.5). -/
def wotsSigBytes : Nat := chains * hashBytes


end Xmss
