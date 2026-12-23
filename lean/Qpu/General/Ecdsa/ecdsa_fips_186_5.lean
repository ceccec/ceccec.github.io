import Qpu.General.Ecdsa.orderBytes
import Qpu.General.Ed448.signatureBytes

namespace Ecdsa

/-- Each signature is twice the bytes its curve order needs, P-521 rounding to sixty-six. -/
theorem ecdsa_fips_186_5 :
    signatureBytes 256 = 64 ∧ signatureBytes 384 = 96 ∧ signatureBytes 521 = 132
      ∧ orderBytes 521 = 66 ∧ 521 + 7 = 8 * 66 := by decide

end Ecdsa
