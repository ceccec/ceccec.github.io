import Qpu.General.Lattice.vertices
import Qpu.General.MlDsa.omega
import Qpu.Processing.Annealing.chimera

/-- One more cell row adds exactly vertices·(2m+1) qubits, for every m. -/
theorem chimera_succ (m : Nat) : chimera (m + 1) = chimera m + vertices * (2 * m + 1) := by
  rw [chimera, chimera]
  rw [show (m + 1) ^ 2 = m ^ 2 + (2 * m + 1) from by
    rw [Nat.pow_two, Nat.pow_two, Nat.add_mul m 1 (m + 1), Nat.mul_add m m 1]; omega]
  rw [Nat.mul_add]
