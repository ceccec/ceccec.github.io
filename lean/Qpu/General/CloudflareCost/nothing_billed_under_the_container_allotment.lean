import Qpu.General.CloudflareCost.cents

namespace CloudflareCost

/-- Dual: at its allotment a container dimension bills nothing and neither does a neuron, so a month of light
use carries the floor and nothing besides. -/
theorem nothing_billed_under_the_container_allotment :
    cents containerMemoryGibS.1 containerMemoryGibS.1 containerMemoryGibS.2 = 0
      ∧ cents containerCpuVcpuS.1 containerCpuVcpuS.1 containerCpuVcpuS.2 = 0
      ∧ cents containerDiskGbS.1 containerDiskGbS.1 containerDiskGbS.2 = 0
      ∧ cents aiNeurons.1 aiNeurons.1 aiNeurons.2 = 0 := by decide +kernel

end CloudflareCost
