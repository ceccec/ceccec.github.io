import Qpu.Processing.QuantumComputer.Cryostat.coldEnough
import Qpu.Processing.QuantumComputer.Cryostat.kelvin_scale_value

namespace Cryostat

/-- the margin grows as the stage gets colder or the qubit higher: at every T ≤ 10 mK and every f ≥ 5 GHz, h·f ≥ 19 · k_B·T -/
theorem qubit_cold_below (f T : Nat) (hf : 5000000000 ≤ f) (hT : T ≤ 10000) : coldEnough f T 19 := by
  unfold coldEnough
  rw [boltzmann_constant_value.1, planck_constant_value.1, kelvin_scale_value]
  have h1 : 19 * 1380649 * T * 10000000 ≤ 19 * 1380649 * 10000 * 10000000 := by
    apply Nat.mul_le_mul_right; apply Nat.mul_le_mul_left; exact hT
  have h2 : 662607015 * 5000000000 ≤ 662607015 * f := Nat.mul_le_mul_left _ hf
  have h3 : 19 * 1380649 * 10000 * 10000000 ≤ 662607015 * 5000000000 := by decide
  exact Nat.le_trans h1 (Nat.le_trans h3 h2)

end Cryostat
/-- info: 'Cryostat.qubit_cold_below' does not depend on any axioms -/
#guard_msgs in #print axioms Cryostat.qubit_cold_below
