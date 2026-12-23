import Qpu.General.Lattice.coins
import Qpu.General.Lattice.coins_two
import Qpu.General.Lattice.n
import Qpu.General.Lattice.n_eq
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.seed_eq
import Qpu.General.Mint.mint

theorem one_plus_six : seed + (mint n - coins) = rays := by rw [rays, n_eq, coins_two, seed_eq]; rw [show mint 3 = 8 from rfl]
/-- info: 'one_plus_six' does not depend on any axioms -/
#guard_msgs in #print axioms one_plus_six
