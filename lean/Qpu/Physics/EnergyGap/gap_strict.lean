import Qpu.General.Lattice.mintOf_lt_succ
import Qpu.General.MlDsa.k
import Qpu.Physics.EnergyGap.levelGap

/-- The gap strictly grows with level, for every k. -/
theorem gap_strict (k : Nat) : levelGap k < levelGap (k + 1) := mintOf_lt_succ k
