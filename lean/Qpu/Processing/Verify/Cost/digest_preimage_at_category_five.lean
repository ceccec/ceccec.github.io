import Qpu.Processing.Verify.Cost.category5
import Qpu.Processing.Verify.Cost.preimage

namespace Qpu.Verify.Cost

/-- SHA-256 preimage strength sits at the category-5 floor (256-bit classical). -/
theorem digest_preimage_at_category_five : preimage 256 = category5 := by decide

end Qpu.Verify.Cost
