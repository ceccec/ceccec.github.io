import Qpu.General.MlDsa.k
import Qpu.General.Sha3.w
import Qpu.Processing.Verify.Uuid.decode

namespace QuantumErrorCorrection

/-- majority decoding -/
def decode (w : Nat) : Bool := ((List.range 3).filter fun k => (w / 2 ^ k) % 2 == 1).length ≥ 2



end QuantumErrorCorrection
