import Qpu.Processing.Verify.Receipt.merkleFold

namespace Qpu.Verify.Receipt

/-- Control: the fold is order-dependent, so swapping two leaves changes the
    root — a tamper-evident receipt cannot commute silently. -/
theorem fold_is_order_sensitive : merkleFold [1, 2] ≠ merkleFold [2, 1] := by decide

end Qpu.Verify.Receipt
