import Qpu.Physics.EnergyGap.aluminium
import Qpu.Physics.EnergyGap.bcs
import Qpu.Physics.EnergyGap.gap
import Qpu.Physics.EnergyGap.niobium
import Qpu.Physics.EnergyGap.transmon

theorem superconductivity : aluminium > 10 ∧ niobium > aluminium ∧ bcs / 100 = 3 ∧ gap aluminium = 88 ∧ gap aluminium > transmon ∧ gap niobium = 679 := by decide +kernel
