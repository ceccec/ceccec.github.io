import Qpu.General.Lattice.mintOf_pos
import Qpu.General.Lattice.n
import Qpu.Processing.Clifford.cliffordOrder
import Qpu.Processing.Clifford.symplectic_pos

/-- The n-qubit Clifford group is nonempty, for every n. -/
theorem cliffordOrder_pos (n : Nat) : 0 < cliffordOrder n :=
  Nat.mul_pos (mintOf_pos _) (symplectic_pos n)
