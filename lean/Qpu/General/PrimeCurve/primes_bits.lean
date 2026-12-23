import Qpu.General.PrimeCurve.p224
import Qpu.General.PrimeCurve.p384
import Qpu.General.PrimeCurve.p521
import Qpu.General.Sha2

namespace PrimeCurve

/-- Each prime has the bit length of its curve: it lies in the interval from 2^(n-1) to 2^n. -/
theorem primes_bits : 2 ^ 223 ≤ p224 ∧ p224 < 2 ^ 224 ∧ 2 ^ 255 ≤ p256 ∧ p256 < 2 ^ 256 ∧ 2 ^ 383 ≤ p384 ∧ p384 < 2 ^ 384 ∧ 2 ^ 520 ≤ p521 ∧ p521 < 2 ^ 521 := by decide +kernel

end PrimeCurve
