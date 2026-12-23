import Qpu.General.Hybrid.hybrid_cost
import Qpu.General.Hybrid.hybrid_speed
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.coins_two
import Qpu.General.Lattice.n
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem hybrid : coins + seed = n ∧ rays + seed = mint n ∧ coins = seed + seed := ⟨hybrid_cost, hybrid_speed, coins_two⟩
