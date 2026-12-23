import Qpu.General.CloudflareCost.cronRuns

namespace CloudflareCost

/-- Variant, the cron trigger at half-hourly against hourly: 1440 runs a month against 720, so the
    hourly variant bills half the invocations for the same work per run. -/
theorem variant_cron_interval :
    cronRuns 30 = 1440 ∧ cronRuns 60 = 720 ∧ cronRuns 60 * 2 = cronRuns 30 := by decide +kernel

end CloudflareCost
