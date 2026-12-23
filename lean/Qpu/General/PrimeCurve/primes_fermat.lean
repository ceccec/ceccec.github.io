import Qpu.General.PrimeCurve.p224
import Qpu.General.PrimeCurve.p384
import Qpu.General.PrimeCurve.p521
import Qpu.General.Sha2

namespace PrimeCurve

/-- Each prime passes Fermat's test to the base 2, as a prime does. -/
theorem primes_fermat : Koblitz.fermat2 p224 = true ∧ Koblitz.fermat2 p256 = true ∧ Koblitz.fermat2 p384 = true ∧ Koblitz.fermat2 p521 = true := by decide +kernel

end PrimeCurve
