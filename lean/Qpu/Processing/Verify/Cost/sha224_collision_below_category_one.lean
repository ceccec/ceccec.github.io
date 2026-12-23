import Qpu.Processing.Verify.Cost.category1
import Qpu.Processing.Verify.Cost.collision

namespace Qpu.Verify.Cost

/-- SHA-224 is the near miss: 112-bit collision strength is below category 1,
    the level NIST deprecates after 2030. -/
theorem sha224_collision_below_category_one : collision 224 < category1 := by decide

end Qpu.Verify.Cost
