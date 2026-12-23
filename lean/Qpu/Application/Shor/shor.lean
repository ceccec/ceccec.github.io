import Qpu.Application.Shor.gcd
import Qpu.Application.Shor.half
import Qpu.Application.Shor.period
import Qpu.Application.Shor.shorBase
import Qpu.Application.Shor.shorModulus
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.seed

theorem shor : period shorBase shorModulus % coins = 0 ∧ half shorBase shorModulus < shorModulus - seed ∧ seed < gcd (half shorBase shorModulus - seed) shorModulus ∧ gcd (half shorBase shorModulus - seed) shorModulus < shorModulus ∧ gcd (half shorBase shorModulus - seed) shorModulus * gcd (half shorBase shorModulus + seed) shorModulus = shorModulus := ⟨rfl, Nat.le_of_ble_eq_true rfl, Nat.le_of_ble_eq_true rfl, Nat.le_of_ble_eq_true rfl, rfl⟩
