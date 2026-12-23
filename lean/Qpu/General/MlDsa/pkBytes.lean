import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.seedBytes
import Qpu.General.MlDsa.t1Bytes
import Qpu.General.Xmss.pkBytes

namespace MlDsa

/-- The public key: the seed beside the packed high-order vector (§7.2). -/
def pkBytes : Nat := seedBytes + t1Bytes * k

end MlDsa
