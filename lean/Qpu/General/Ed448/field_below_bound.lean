import Qpu.General.Xecdh

namespace Ed448

/-- The field stands below the power that bounds it. -/
theorem field_below_bound : p448 < 2 ^ 448 := by decide +kernel

end Ed448
