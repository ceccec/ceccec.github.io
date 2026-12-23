import Qpu.Processing.QuantumComputer.Cryostat.coldEnough
import Qpu.Processing.QuantumComputer.Cryostat.kelvin_scale_value

namespace Cryostat

/-- At every temperature of 300 K or more and every qubit frequency up to 7 GHz, the top of the 5-7 GHz band Sycamore operates in
    (arXiv:1910.11333, SI VI.2.1), h·f is below k_B·T, so `coldEnough` fails even at ratio 1. The constants are NIST's, as its
    CODATA 2022 table states them exact (https://physics.nist.gov/cuu/Constants/Table/allascii.txt, pinned as CODATA-2022-allascii in vectors/nist/acvp.json):
    h = 6.626 070 15 e-34 J Hz^-1 and k_B = 1.380 649 e-23 J K^-1, which are `planck_constant` and `boltzmann_constant`.
    The proof uses, from Lean: `Nat.mul_le_mul_left`, `Nat.mul_le_mul_right`, `of_decide_eq_true`, `congrArg`, `Eq.mpr`,
    `Nat.lt_irrefl`, `Nat.lt_of_le_of_lt`, `Nat.le_trans`, and no axiom. -/
theorem not_cold_at_room (f T : Nat) (hf : f ≤ 7000000000) (hT : 300000000 ≤ T) : ¬ coldEnough f T 1 := by
  unfold coldEnough
  rw [boltzmann_constant_value.1, planck_constant_value.1, kelvin_scale_value]
  intro h
  have h1 : 662607015 * f ≤ 662607015 * 7000000000 := Nat.mul_le_mul_left _ hf
  have h2 : 1 * 1380649 * 300000000 * 10000000 ≤ 1 * 1380649 * T * 10000000 := by
    apply Nat.mul_le_mul_right; apply Nat.mul_le_mul_left; exact hT
  have h3 : 662607015 * 7000000000 < 1 * 1380649 * 300000000 * 10000000 := by decide
  exact Nat.lt_irrefl _ (Nat.lt_of_le_of_lt (Nat.le_trans h2 (Nat.le_trans h h1)) h3)

end Cryostat
/-- info: 'Cryostat.not_cold_at_room' does not depend on any axioms -/
#guard_msgs in #print axioms Cryostat.not_cold_at_room
