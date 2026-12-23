import Qpu.General.Lattice.coins
import Qpu.General.Lattice.coins_two
import Qpu.General.Lattice.n
import Qpu.General.Lattice.n_eq
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.seed_eq

theorem hybrid_cost : coins + seed = n := by rw [coins_two, seed_eq, n_eq]
