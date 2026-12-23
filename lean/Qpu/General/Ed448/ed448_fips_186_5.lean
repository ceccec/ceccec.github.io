import Qpu.General.Ed448.encodedBytes
import Qpu.General.Ed448.signatureBytes

namespace Ed448

/-- The encoding is fifty-seven bytes, one above the field, and a signature is its two halves. -/
theorem ed448_fips_186_5 :
    encodedBytes = 57 ∧ signatureBytes = 114 ∧ 57 * 8 = 456 ∧ 456 = 448 + 8 := by decide

end Ed448
