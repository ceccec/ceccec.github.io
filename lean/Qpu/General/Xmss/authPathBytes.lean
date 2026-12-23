import Qpu.General.Xmss.hashBytes
import Qpu.General.Xmss.height

namespace Xmss

/-- The authentication path: one hash a level (§4.1.9). -/
def authPathBytes : Nat := height * hashBytes


end Xmss
