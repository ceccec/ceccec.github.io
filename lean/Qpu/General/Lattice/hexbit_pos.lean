import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.hexbit_eq
import Qpu.General.Lattice.n_eq
import Qpu.General.Lattice.seed_eq

theorem hexbit_pos : 0 < hexbit := by rw [hexbit_eq, n_eq, seed_eq]; exact Nat.succ_pos 3
