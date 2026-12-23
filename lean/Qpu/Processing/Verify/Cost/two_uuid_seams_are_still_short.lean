import Qpu.Processing.Verify.Cost.category1
import Qpu.Processing.Verify.Cost.chained
import Qpu.Processing.Verify.Cost.collision

namespace Qpu.Verify.Cost

/-- Even two UUID seams stay short: 61 + 61 = 122 < 128. -/
theorem two_uuid_seams_are_still_short : chained (collision 122) 2 < category1 := by decide

end Qpu.Verify.Cost
