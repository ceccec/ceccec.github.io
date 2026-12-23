import Qpu.General.CloudflareCost.billable

namespace CloudflareCost

/-- Cents a month: billable usage rounded up to the next million, at a rate in cents per million. -/
def cents (used included ratePerMillion : Nat) : Nat :=
  (billable used included + 999999) / 1000000 * ratePerMillion


end CloudflareCost
