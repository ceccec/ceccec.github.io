import Qpu.General.CloudflareCost.proverDiskGb
import Qpu.General.CloudflareCost.proverMemoryGib
import Qpu.General.CloudflareCost.proverVcpu

namespace CloudflareCost

/-- The seconds a standard-4 prover may run inside each included allotment: memory and disk are charged on the
provisioned resources, so they divide by what the instance provisions; CPU divides only where every vCPU is
busy. At full tilt the CPU allotment is spent first and the memory allotment next, and the disk allotment lasts
the longest of the three. -/
theorem the_prover_spends_cpu_before_memory_at_full_tilt :
    containerMemoryGibS.1 / proverMemoryGib = 7500
      ∧ containerCpuVcpuS.1 / proverVcpu = 5625
      ∧ containerDiskGbS.1 / proverDiskGb = 36000
      ∧ containerCpuVcpuS.1 / proverVcpu < containerMemoryGibS.1 / proverMemoryGib
      ∧ containerMemoryGibS.1 / proverMemoryGib < containerDiskGbS.1 / proverDiskGb := by decide +kernel

end CloudflareCost
