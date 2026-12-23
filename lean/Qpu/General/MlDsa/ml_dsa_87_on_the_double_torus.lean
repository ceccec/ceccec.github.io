import Qpu.General.Xmss.pkBytes
import Qpu.General.Xmss.sigBytes

namespace MlDsa

/-- Both lengths cut by the double torus: the key closes on the octant, the signature leaves the
remainder the surface shows rather than hides. -/
theorem ml_dsa_87_on_the_double_torus :
    pkBytes % Nist.cnsa2DoubleTorusOctants = 0 ∧ sigBytes % Nist.cnsa2DoubleTorusOctants = 3
      ∧ pkBytes < sigBytes := by decide +kernel

end MlDsa
