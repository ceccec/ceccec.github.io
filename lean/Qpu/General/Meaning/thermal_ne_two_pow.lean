import Qpu.General.Meaning.thermal_eq_mul
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.Physics.EnergyGap.thermal

/-- Every thermal energy value is divisible by 5, so `thermal m` never equals `2 ^ k` (`thermal_eq_mul`, `Nat.pow_succ`). -/
theorem thermal_ne_two_pow (m k : Nat) : thermal m ≠ 2 ^ k := by
  have h2 : 2 ^ k % 5 ≠ 0 := by
    induction k with
    | zero => decide
    | succ k ih => rw [Nat.pow_succ]; omega
  have ht : thermal m % 5 = 0 := by
    rw [thermal_eq_mul]
    omega
  intro h
  rw [h] at ht
  exact h2 ht
