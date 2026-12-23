import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.seed_eq
import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_succ

theorem mint_seed : mint (n + seed) = mint n + mint n := by rw [seed_eq, mintOf_succ]
