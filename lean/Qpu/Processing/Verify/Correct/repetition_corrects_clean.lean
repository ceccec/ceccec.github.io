import Qpu.General.Sha3.b
import Qpu.Processing.Verify.Correct.maj3

namespace Qpu.Verify.Correct

/-- A clean codeword decodes to itself. -/
theorem repetition_corrects_clean (b : Bool) : maj3 b b b = b := by
  cases b <;> decide

end Qpu.Verify.Correct
