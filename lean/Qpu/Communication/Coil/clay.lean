import Qpu.Communication.Coil.coil
import Qpu.Communication.Coil.two_x_seven_coins
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.n
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem clay : coins * rays = (seed + (mint n - coins)) * coins ∧ (seed + (mint n - coins)) * coins = coil := ⟨two_x_seven_coins, by rw [← two_x_seven_coins]; rfl⟩
/-- info: 'clay' does not depend on any axioms -/
#guard_msgs in #print axioms clay
