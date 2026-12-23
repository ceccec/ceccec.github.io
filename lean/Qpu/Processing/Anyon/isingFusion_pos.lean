import Qpu.General.Lattice.mintOf_pos
import Qpu.Processing.Anyon.isingFusion

/-- Every Ising-anyon pair dimension is at least one state, for every m. -/
theorem isingFusion_pos (m : Nat) : 0 < isingFusion m := mintOf_pos _
