import Qpu.General.AesGcm

namespace Hmac

/-- The block is 64 bytes up to SHA-256 and 128 bytes for SHA-384 and SHA-512. -/
theorem block_sizes :
    blockBytes 28 = 64 ∧ blockBytes 32 = 64 ∧ blockBytes 48 = 128 ∧ blockBytes 64 = 128 := by decide

end Hmac
