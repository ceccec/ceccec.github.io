import Qpu.General.Koblitz.sqRun
import Qpu.General.Koblitz571.f571
import Qpu.General.Koblitz571.k571_field
import Qpu.General.Sha2

namespace Koblitz

/-- The conditions `isField` states for K-571: the degree is prime, the polynomial has both end terms and an odd number of terms, and the squaring chain above. -/
theorem k571_isField : isPrime 571 = true ∧ ([571, 10, 5, 2, 0].contains 571 && [571, 10, 5, 2, 0].contains 0 && [571, 10, 5, 2, 0].length % 2 == 1) = true ∧ sqRun f571 2 571 = 2 :=
  ⟨by decide +kernel, by decide +kernel, k571_field⟩

end Koblitz
