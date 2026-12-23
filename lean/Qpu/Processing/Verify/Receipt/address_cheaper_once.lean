import Qpu.Processing.Verify.Receipt.checkDs
import Qpu.Processing.Verify.Receipt.evalDs
import Qpu.Processing.Verify.Receipt.rerun
import Qpu.Processing.Verify.Receipt.sealed

namespace Qpu.Verify.Receipt

/-- Even the first run is cheaper: lookup beats evaluation. -/
theorem address_cheaper_once : sealed 1 checkDs 0 < rerun 1 evalDs := by decide

end Qpu.Verify.Receipt
