
namespace CloudflareCost

/-- What the included allotments come to in the units their rates are charged by. -/
theorem container_allotments_in_seconds :
    containerMemoryGibS.1 = 90000 ∧ containerCpuVcpuS.1 = 22500 ∧ containerDiskGbS.1 = 720000
      ∧ aiNeurons.1 = 300000 := by decide +kernel

end CloudflareCost
