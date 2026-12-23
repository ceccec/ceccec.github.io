import Qpu.Application.Grover.groverSize
import Qpu.General.Lattice.mintOf_lt
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega

/-- Growth is strict at every size: adding a qubit pair strictly enlarges the database. -/
theorem groverSize_strict_growth (k : Nat) : groverSize k < groverSize (k + 1) :=
  mintOf_lt (by omega : 2 * k < 2 * (k + 1))
