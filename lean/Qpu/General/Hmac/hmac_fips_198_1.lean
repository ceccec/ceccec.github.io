import Qpu.General.Hmac.ipad
import Qpu.General.Hmac.keyedBytes
import Qpu.General.Hmac.opad

namespace Hmac

/-- The keyed hash over SHA-384 holds a 128-byte block beside its 48-byte digest. -/
theorem hmac_fips_198_1 : ipad ^^^ opad = 0x6a ∧ keyedBytes 48 = 176 := by decide

end Hmac
