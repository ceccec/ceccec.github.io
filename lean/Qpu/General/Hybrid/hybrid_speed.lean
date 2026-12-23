import Qpu.General.Lattice.coins_two
import Qpu.General.Lattice.n
import Qpu.General.Lattice.n_eq
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.seed_eq
import Qpu.General.Mint.mint

theorem hybrid_speed : rays + seed = mint n := by rw [rays, n_eq, coins_two, seed_eq]; rw [show mint 3 = 8 from rfl]
