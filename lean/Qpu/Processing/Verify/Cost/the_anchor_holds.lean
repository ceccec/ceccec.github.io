import Qpu.Processing.Verify.Cost.category2
import Qpu.Processing.Verify.Cost.chained
import Qpu.Processing.Verify.Cost.collision

namespace Qpu.Verify.Cost

/-- Control: a full-width digest chained once does clear category 2 —
    the refusals above are not vacuous. -/
theorem the_anchor_holds : category2 ≤ chained (collision 256) 1 := by decide

end Qpu.Verify.Cost
