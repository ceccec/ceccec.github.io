import Qpu.General.Lattice.seed
import Qpu.General.Lattice.seed_eq
import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_succ
import Qpu.General.MlDsa.k

theorem split_coin (k : Nat) : mint (k + seed) = mint k + mint k := by rw [seed_eq, mintOf_succ]
