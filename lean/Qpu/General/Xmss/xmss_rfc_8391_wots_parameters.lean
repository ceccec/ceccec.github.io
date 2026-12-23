import Qpu.General.Xmss.hashBytes
import Qpu.General.Xmss.len1
import Qpu.General.Xmss.len2
import Qpu.General.Xmss.winternitz
import Qpu.General.Xmss.wotsSigBytes
import Qpu.Information.Qubit.chains

namespace Xmss

/-- The WOTS+ parameters are the ones RFC 8391 §3.1.1 states for SHA2-256. -/
theorem xmss_rfc_8391_wots_parameters :
    hashBytes = 32 ∧ winternitz = 16 ∧ len1 = 64 ∧ len2 = 3 ∧ chains = 67
      ∧ wotsSigBytes = 2144 := by decide +kernel

end Xmss
