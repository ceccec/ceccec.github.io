import Qpu.General.AesGcm
import Qpu.General.Ecdsa.orderBytes
import Qpu.General.Ed448.signatureBytes

namespace Ecdsa

/-- A signature: the two integers r and s, each the bytes of the order. -/
def signatureBytes (bits : Nat) : Nat := 2 * orderBytes bits

end Ecdsa
