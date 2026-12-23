import Qpu.General.MlKem.ekBytes
import Qpu.General.MlKem.polyBytes
import Qpu.General.MlKem.q

namespace MlKem

/-- The modulus is 3329, and each encapsulation key is its rank of polynomials beside the seed. -/
theorem ml_kem_fips_203 :
    q = 3329 ∧ polyBytes = 384 ∧ ekBytes 2 = 800 ∧ ekBytes 3 = 1184 ∧ ekBytes 4 = 1568 := by decide

end MlKem
