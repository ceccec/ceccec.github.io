import Qpu.General.Sha3.b
import Qpu.Processing.Verify.Uuid.encode

namespace QuantumErrorCorrection

/-- the three-bit repetition code word of `b` -/
def encode (b : Bool) : Nat := if b then 7 else 0

end QuantumErrorCorrection
