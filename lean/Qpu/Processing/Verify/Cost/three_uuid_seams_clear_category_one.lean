import Qpu.Processing.Verify.Cost.category1
import Qpu.Processing.Verify.Cost.chained
import Qpu.Processing.Verify.Cost.collision

namespace Qpu.Verify.Cost

/-- Three clear the floor — that is what multi-seam must mean to be worth saying. -/
theorem three_uuid_seams_clear_category_one : category1 ≤ chained (collision 122) 3 := by decide

end Qpu.Verify.Cost
