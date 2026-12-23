import Qpu.General.MlKem.q
import Qpu.Processing.QuantumProcessor.degree

namespace MlDsa

/-- The modulus and the degree are the ones FIPS 204 Table 1 states. -/
theorem ml_dsa_fips_204_ring : q = 8380417 ∧ degree = 256 := by decide +kernel

end MlDsa
