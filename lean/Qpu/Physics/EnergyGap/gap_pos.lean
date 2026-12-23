import Qpu.General.Lattice.mintOf_pos
import Qpu.General.MlDsa.k
import Qpu.Physics.EnergyGap.levelGap

/-- Every level has a positive gap, for every k. -/
theorem gap_pos (k : Nat) : 0 < levelGap k := mintOf_pos k
