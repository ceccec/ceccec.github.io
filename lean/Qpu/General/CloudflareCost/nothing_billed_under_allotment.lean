import Qpu.General.CloudflareCost.cents

namespace CloudflareCost

/-- Dual: under its allotment a dimension bills nothing, so no variant can save there. -/
theorem nothing_billed_under_allotment :
    cents 9999999 workersRequests.1 workersRequests.2 = 0 ∧
      cents 999999 doRequests.1 doRequests.2 = 0 ∧
      cents 10000000 kvReads.1 kvReads.2 = 0 := by decide +kernel

end CloudflareCost
