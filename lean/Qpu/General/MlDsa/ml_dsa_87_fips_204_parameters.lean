import Qpu.General.MlDsa.eGamma1
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.lambdaBits
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace MlDsa

/-- The ML-DSA-87 ranks, bounds and weight are the ones Table 2 states. -/
theorem ml_dsa_87_fips_204_parameters :
    k = 8 ∧ l = 7 ∧ _root_.mint eGamma1 = 524288 ∧ omega = 75 ∧ lambdaBits = 256 := by decide +kernel

end MlDsa
