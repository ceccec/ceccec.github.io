import Qpu.General.AesGcm

namespace Hmac

/-- The block of a hash whose digest is `d` bytes: 64 up to SHA-256, 128 above it (FIPS 180-4 §1). -/
def blockBytes (d : Nat) : Nat := if d ≤ 32 then 64 else 128
