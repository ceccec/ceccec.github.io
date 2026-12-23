import Qpu.Application.Grover.groverSize
import Qpu.General.Lattice.mintOf_pos
import Qpu.General.MlDsa.k

/-- For every k the database is nonempty: there is always something to search. -/
theorem groverSize_pos (k : Nat) : 0 < groverSize k := mintOf_pos (2 * k)
