import Qpu.General.Lattice.mintOf_pos
import Qpu.General.Lattice.n
import Qpu.Processing.Clifford.sympProd_pos
import Qpu.Processing.Clifford.symplectic

/-- Sp(2n, 2) is a nonempty group, for every n. -/
theorem symplectic_pos (n : Nat) : 0 < symplectic n :=
  Nat.mul_pos (mintOf_pos _) (sympProd_pos n)
