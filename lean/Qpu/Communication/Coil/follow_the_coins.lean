import Qpu.Communication.Coil.practice
import Qpu.Communication.Coil.theory
import Qpu.General.Lattice.coins

theorem follow_the_coins (app : Nat) : app + coins = app + theory + practice := by rw [theory, practice, coins, ← Nat.add_assoc]
/-- info: 'follow_the_coins' does not depend on any axioms -/
#guard_msgs in #print axioms follow_the_coins
