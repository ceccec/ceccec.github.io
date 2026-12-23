import Qpu.General.CloudflareCost.cents
import Qpu.General.CloudflareCost.minimumMonthly

namespace CloudflareCost

/-- The model reproduces Cloudflare's own worked example for a Durable Object: 1.5 million requests
    and 1,000,000 seconds at 128 MB is 15 cents of requests, no duration charge, and $5.15 in all. -/
theorem matches_published_durable_object_example :
    cents 1500000 doRequests.1 doRequests.2 = 15 ∧
      1000000 * 128 / 1000 = 128000 ∧
      cents (1000000 * 128 / 1000) doDurationGbS.1 doDurationGbS.2 = 0 ∧
      cents 1500000 doRequests.1 doRequests.2 + minimumMonthly = 515 := by decide +kernel

end CloudflareCost
