import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.hexbit_pos
import Qpu.General.Lattice.mintOf_lt
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.seed_eq
import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_zero

theorem propulsion : mint hexbit > seed := by rw [seed_eq]; exact (mintOf_zero ▸ mintOf_lt hexbit_pos)
