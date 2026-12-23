import Qpu.General.Pbkdf.maxBlocks
import Qpu.General.Xmss.hashBytes

namespace Pbkdf

/-- The widest derived key that bound allows. -/
def maxKeyBytes : Nat := maxBlocks * hashBytes





end Pbkdf
