import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.lambdaBits
import Qpu.General.MlDsa.omega
import Qpu.General.MlDsa.zBytes
import Qpu.General.Sha3.l
import Qpu.General.Xmss.sigBytes

namespace MlDsa

/-- The signature: the commitment hash, the packed response, and the hint (§7.2). -/
def sigBytes : Nat := lambdaBits / _root_.hexbit + zBytes * l + omega + k






end MlDsa
