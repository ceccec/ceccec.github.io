import Qpu.General.AesGcm
import Qpu.General.Xwing
/-! # Xecdh
X25519 and X448 as RFC 7748 defines them. No parameter is typed that the document derives: each field
is its defining prime, and each key length is the bytes that field needs (§4.1, §4.2). -/

namespace Xecdh

/-- The field of X25519: `2 ^ 255 - 19` (§4.1). -/
def p25519 : Nat := 2 ^ 255 - 19
/-- The field of X448: `2 ^ 448 - 2 ^ 224 - 1` (§4.2). -/
def p448 : Nat := 2 ^ 448 - 2 ^ 224 - 1
/-- The bytes a scalar or coordinate of a field of `bits` bits takes. -/
def keyBytes (bits : Nat) : Nat := (bits + 7) / 8

/-- Each key is the bytes its field needs, and the X448 prime stands below the power that bounds it. -/
theorem xecdh_rfc_7748 :
    keyBytes 255 = 32 ∧ keyBytes 448 = 56 ∧ 32 * 8 = 256 ∧ 56 * 8 = 448 ∧ p448 < 2 ^ 448 := by
  decide +kernel

end Xecdh
