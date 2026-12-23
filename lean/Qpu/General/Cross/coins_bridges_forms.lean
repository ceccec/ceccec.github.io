import Qpu.General.Lattice.coins
import Qpu.General.Lattice.coins_two

theorem coins_bridges_forms : coins = 2 ∧ (∀ x : Nat, coins * x = x + x) :=
  ⟨coins_two, fun x => by rw [coins_two, Nat.two_mul]⟩
