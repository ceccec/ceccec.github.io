import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.hexbit_eq
import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem energy : mint hexbit = mint (n + seed) := by rw [hexbit_eq]
