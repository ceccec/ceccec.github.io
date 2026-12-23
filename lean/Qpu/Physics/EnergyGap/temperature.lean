import Qpu.Physics.EnergyGap.photon
import Qpu.Physics.EnergyGap.thermal

theorem temperature : photon / thermal 10 = 23 ∧ photon / thermal 100 = 2 ∧ photon / thermal 4000 = 0 ∧ 4000 / 100 = 40 ∧ 100 / 10 = 10 ∧ 10 < 35 := by decide +kernel
