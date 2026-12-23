import Qpu.General.CloudflareCost.cents

namespace CloudflareCost

/-- Variant, a Durable Object held in memory against one that hibernates when idle: a month idle at
    128 MB is 331776 GB-s held awake, which still sits inside the included allotment and so bills
    nothing, and none at all when it hibernates: duration is saved only above 400000 GB-s. -/
theorem variant_durable_object_hibernation :
    cents (30 * 24 * 3600 * 128 / 1000) doDurationGbS.1 doDurationGbS.2 = 0 ∧
      30 * 24 * 3600 * 128 / 1000 = 331776 ∧
      cents 0 doDurationGbS.1 doDurationGbS.2 = 0 := by decide +kernel

end CloudflareCost
