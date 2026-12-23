import Qpu.Processing.Verify.Receipt.checkDs

namespace Qpu.Verify.Receipt

/-- Control: caching is itself not free — the address check has nonzero cost. -/
theorem caching_has_a_cost : 0 < checkDs := by decide

end Qpu.Verify.Receipt
