import Qpu.Processing.Verify.Receipt.checkDs
import Qpu.Processing.Verify.Receipt.evalDs
import Qpu.Processing.Verify.Receipt.rerun
import Qpu.Processing.Verify.Receipt.sealed

namespace Qpu.Verify.Receipt

/-- Break-even arrives by run two: caching is already net-positive on the
    first repeat. -/
theorem breaks_even_by_run_two : sealed 2 checkDs 0 < rerun 2 evalDs := by decide

end Qpu.Verify.Receipt
