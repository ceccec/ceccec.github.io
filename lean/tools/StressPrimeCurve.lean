import Mathlib.NumberTheory.LucasLehmer
import Qpu.General.PrimeCurve.p224
import Qpu.General.PrimeCurve.p384
import Qpu.General.PrimeCurve.p521
import Qpu.General.Sha2

namespace StressPrimeCurve
open PrimeCurve

/-- The port's P-521 prime is Mathlib's Mersenne number for 521. -/
theorem p521_is_mersenne : p521 = mersenne 521 := by simp only [p521, mersenne]

set_option maxRecDepth 100000 in
/-- The P-521 prime is prime by Mathlib's own Lucas-Lehmer test, not by the port's Fermat check. -/
theorem p521_prime : Nat.Prime p521 := by
  rw [p521_is_mersenne]
  exact lucas_lehmer_sufficiency 521 (by norm_num) (by norm_num)

/-- The dual: the number two above it is divisible by three, so it is not prime. -/
theorem p521_plus_two_not_prime : ¬ Nat.Prime (p521 + 2) :=
  Nat.not_prime_of_dvd_of_lt (m := 3) (by decide +kernel) (by norm_num) (by decide +kernel)

/-- The bit lengths agree with the kernel's own `Nat.log2`, independent of the port's bounds. -/
theorem curve_bits : Nat.log2 p224 = 223 ∧ Nat.log2 p256 = 255 ∧ Nat.log2 p384 = 383 ∧ Nat.log2 p521 = 520 := by decide +kernel
