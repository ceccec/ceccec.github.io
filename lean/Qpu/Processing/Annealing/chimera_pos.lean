import Qpu.General.Lattice.mintOf_pos
import Qpu.General.Lattice.n
import Qpu.Processing.Annealing.chimera

/-- A nonempty topology has qubits, for every cell size m ≥ 1. -/
theorem chimera_pos (m : Nat) (h : 0 < m) : 0 < chimera m :=
  Nat.mul_pos (mintOf_pos n) (Nat.pow_pos h)
