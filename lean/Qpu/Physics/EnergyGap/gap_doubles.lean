import Qpu.General.Mint.mintOf_succ
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.Physics.EnergyGap.levelGap

/-- One more level exactly doubles the gap, for every k. -/
theorem gap_doubles (k : Nat) : levelGap (k + 1) = 2 * levelGap k := by
  rw [levelGap, levelGap, mintOf_succ]
  omega
