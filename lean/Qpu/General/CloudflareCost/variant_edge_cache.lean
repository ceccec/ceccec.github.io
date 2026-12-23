import Qpu.General.CloudflareCost.cents
import Qpu.General.CloudflareCost.cpuMsWithCache

namespace CloudflareCost

/-- Variant, edge cache off against on at nine hits in ten, over a hundred million requests of
    seven CPU milliseconds each: the CPU bill falls from 1340 cents to 80. -/
theorem variant_edge_cache :
    cents (cpuMsWithCache 100000000 7 0) workersCpuMs.1 workersCpuMs.2 = 1340 ∧
      cents (cpuMsWithCache 100000000 7 90) workersCpuMs.1 workersCpuMs.2 = 80 := by decide +kernel

end CloudflareCost
