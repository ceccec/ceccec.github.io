import Qpu.General.Sha3.b
import Qpu.Processing.QuantumErrorCorrection.flip
import Qpu.Processing.Verify.Uuid.decode
import Qpu.Processing.Verify.Uuid.encode

namespace QuantumErrorCorrection

/-- the repetition code corrects every single bit flip, and no flip at all -/
theorem repetition_corrects : ∀ b : Bool, ∀ e, e < 4 → decode (flip e (encode b)) = b := by decide

end QuantumErrorCorrection
