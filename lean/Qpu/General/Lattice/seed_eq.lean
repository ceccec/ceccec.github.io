import Qpu.General.Lattice.seed
import Qpu.General.Mint.mintOf_zero

theorem seed_eq : seed = 1 := by rw [seed, Nat.sub_self, mintOf_zero]
