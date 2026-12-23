import Qpu.General.Lattice.mintOf_pos
import Qpu.General.Lattice.n
import Qpu.General.Lattice.n_eq
import Qpu.General.MlDsa.omega
import Qpu.Processing.Annealing.pegasus

/-- Two or more cells always hold Pegasus qubits, uniformly in m. -/
theorem pegasus_pos (m : Nat) (h : 1 < m) : 0 < pegasus m := by
  rw [pegasus]
  have hm : 0 < m := by omega
  have hms : 0 < m - 1 := by omega
  exact Nat.mul_pos (Nat.mul_pos (Nat.mul_pos (mintOf_pos n) (by rw [n_eq]; exact Nat.succ_pos 2 : 0 < n)) hm) hms
