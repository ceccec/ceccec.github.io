
namespace CloudflareCost

def cpuMsWithCache (requests cpuMsEach hitPercent : Nat) : Nat :=
  requests * (100 - hitPercent) / 100 * cpuMsEach



end CloudflareCost
