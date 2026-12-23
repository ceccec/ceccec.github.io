import Qpu.General.Pbkdf.maxBlocks
import Qpu.General.Pbkdf.maxKeyBytes

namespace Pbkdf

/-- The derived-key bound is the counter's own, so a key wider than it is refused rather than silently
wrapped. -/
theorem pbkdf_sp_800_132_key_bound :
    maxBlocks = 4294967295 ∧ maxKeyBytes = 137438953440 := by decide +kernel

end Pbkdf
