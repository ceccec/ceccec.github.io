import Qpu.Communication.Coil.one_plus_six
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.n
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint

theorem two_x_seven_coins : coins * rays = (seed + (mint n - coins)) * coins := by rw [one_plus_six, Nat.mul_comm]
/-- info: 'two_x_seven_coins' does not depend on any axioms -/
#guard_msgs in #print axioms two_x_seven_coins
