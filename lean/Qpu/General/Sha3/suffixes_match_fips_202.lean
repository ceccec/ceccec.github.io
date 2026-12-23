import Qpu.General.Sha3.sha3Domain
import Qpu.General.Sha3.shakeDomain
import Qpu.General.Sha3.suffix

namespace Sha3

/-- The padded suffixes the standard fixes: 0x06 for SHA-3 and 0x1F for SHAKE (§B.2), each derived
from its own domain bits rather than written down. -/
theorem suffixes_match_fips_202 : suffix sha3Domain = 0x06 ∧ suffix shakeDomain = 0x1F := by decide

end Sha3
