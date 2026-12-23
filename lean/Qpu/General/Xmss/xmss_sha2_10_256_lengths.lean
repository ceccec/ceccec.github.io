import Qpu.General.Xmss.authPathBytes
import Qpu.General.Xmss.height
import Qpu.General.Xmss.pkBytes
import Qpu.General.Xmss.pkWithOidBytes
import Qpu.General.Xmss.sigBytes

namespace Xmss

/-- The key and signature lengths of XMSS-SHA2_10_256 (§5.3). -/
theorem xmss_sha2_10_256_lengths :
    height = 10 ∧ authPathBytes = 320 ∧ pkBytes = 64 ∧ pkWithOidBytes = 68
      ∧ sigBytes = 2500 := by decide +kernel

end Xmss
