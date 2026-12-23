import Qpu.General.Koblitz.clmul
import Qpu.General.Koblitz.gfmul
import Qpu.General.Koblitz.isField
import Qpu.General.Koblitz.pmod
import Qpu.General.Koblitz.poly
import Qpu.General.MlDsa.k
import Qpu.General.MlKem.q
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i

namespace StressKoblitz
open Koblitz

/-- The carry-less product has, at each bit k, the parity of the pairs of bits of a and b that add up to k: the definition of a product of polynomials over GF(2), checked against the port's shift-and-xor loop. -/
theorem clmul_spec : ∀ a < 64, ∀ b < 64, ∀ k < 12, ((clmul a b).testBit k == (((List.range (k + 1)).countP fun i => a.testBit i && b.testBit (k - i)) % 2 == 1)) = true := by decide +kernel

/-- The remainder is below the degree of f, and x minus it is a multiple of f: the definition of a remainder, checked for every x below 256 over x^4 + x + 1. -/
theorem pmod_spec : ∀ x < 256, pmod (poly [4, 1, 0]) x < 16 ∧ ∃ q < 256, x ^^^ pmod (poly [4, 1, 0]) x = clmul (poly [4, 1, 0]) q := by decide +kernel

/-- Over x^5 + x^2 + 1 every nonzero element has an inverse, which is what makes it a field. -/
theorem gf32_inverses : ∀ a < 32, a ≠ 0 → ∃ b < 32, gfmul (poly [5, 2, 0]) a b = 1 := by decide +kernel

/-- The dual: x^5 + x^4 + 1 is (x^2 + x + 1)(x^3 + x + 1), so some nonzero element has no inverse. -/
theorem gf32_reducible_dual : ¬ ∀ a < 32, a ≠ 0 → ∃ b < 32, gfmul (poly [5, 4, 0]) a b = 1 := by decide +kernel

/-- Over x^7 + x + 1 every nonzero element has an inverse. -/
theorem gf128_inverses : ∀ a < 128, a ≠ 0 → ∃ b < 128, gfmul (poly [7, 1, 0]) a b = 1 := by decide +kernel

/-- The port's field verdict agrees with the inverse test: true for the two irreducible polynomials, false for the reducible one. -/
theorem field_verdicts : isField 5 [5, 2, 0] = true ∧ isField 7 [7, 1, 0] = true ∧ isField 5 [5, 4, 0] = false := by decide +kernel

end StressKoblitz
