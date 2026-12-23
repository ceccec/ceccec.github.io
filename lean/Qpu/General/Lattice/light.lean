import Qpu.General.Lattice.seed
import Qpu.General.Lattice.seed_eq
import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_zero

theorem light : seed = mint 0 := by rw [seed_eq, mintOf_zero]
