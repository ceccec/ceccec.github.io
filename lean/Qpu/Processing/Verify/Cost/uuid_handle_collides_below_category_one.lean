import Qpu.Processing.Verify.Cost.category1
import Qpu.Processing.Verify.Cost.collision

namespace Qpu.Verify.Cost

/-- A 122-free-bit UUID handle collides at 2⁶¹ — below category 1.
    A bare address is not a security boundary. -/
theorem uuid_handle_collides_below_category_one : collision 122 < category1 := by decide

end Qpu.Verify.Cost
