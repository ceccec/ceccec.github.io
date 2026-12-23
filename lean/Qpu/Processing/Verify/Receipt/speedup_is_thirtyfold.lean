import Qpu.Processing.Verify.Receipt.checkDs
import Qpu.Processing.Verify.Receipt.evalDs

namespace Qpu.Verify.Receipt

/-- ~30× speedup: 15·30 ≤ 459 < 15·31, so the ledger factor is bracketed
    between 30 and 31 for the reference bundle. -/
theorem speedup_is_thirtyfold : 30 * checkDs ≤ evalDs ∧ evalDs < 31 * checkDs := by decide

end Qpu.Verify.Receipt
