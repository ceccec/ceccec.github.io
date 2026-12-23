import Qpu.General.Xmss.authPathBytes
import Qpu.General.Xmss.hashBytes
import Qpu.General.Xmss.idxBytes
import Qpu.General.Xmss.sigBytes
import Qpu.General.Xmss.wotsSigBytes

namespace Xmss

/-- The signature accounts for every part of itself: nothing in it is unaccounted, and the two long
parts alone do not fill it, so the index and the randomness are not silently dropped. -/
theorem the_signature_accounts_for_every_part :
    sigBytes = idxBytes + hashBytes + wotsSigBytes + authPathBytes
      ∧ wotsSigBytes + authPathBytes < sigBytes := by decide +kernel

end Xmss
