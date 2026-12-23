import Qpu.General.Meaning.pegasus_eq_mul
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.Processing.Annealing.pegasus

/-- Every Pegasus size is divisible by 3, so `pegasus m` never equals `2 ^ k` (`pegasus_eq_mul`, `Nat.pow_succ`). -/
theorem pegasus_ne_two_pow (m k : Nat) : pegasus m ≠ 2 ^ k := by
  have h2 : 2 ^ k % 3 ≠ 0 := by
    induction k with
    | zero => decide
    | succ k ih => rw [Nat.pow_succ]; omega
  have hp : pegasus m % 3 = 0 := by
    rw [pegasus_eq_mul, show (24 : Nat) = 3 * 8 from rfl, Nat.mul_assoc 3 8 m, Nat.mul_assoc 3 (8 * m) (m - 1)]
    omega
  intro h
  rw [h] at hp
  exact h2 hp
