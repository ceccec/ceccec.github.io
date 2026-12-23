import Qpu.Processing.Verify.Cost.category2
import Qpu.Processing.Verify.Cost.collision

namespace Qpu.Verify.Cost

/-- Its collision strength sits at the category-2 floor (128-bit classical birthday). -/
theorem digest_collision_at_category_two : collision 256 = category2 := by decide

end Qpu.Verify.Cost
