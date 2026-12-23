import Qpu.General.Xmss.pkBytes
import Qpu.General.Xmss.sigBytes
import Qpu.General.Xmss.wotsSigBytes

namespace Xmss

/-- Cut by the double torus: the key and the WOTS+ signature close on the octant, the signature leaves
the remainder the surface shows rather than hides. -/
theorem xmss_on_the_double_torus :
    pkBytes % _root_.vertices = 0 ∧ wotsSigBytes % _root_.vertices = 0
      ∧ sigBytes % _root_.vertices = 4 := by decide +kernel

end Xmss
