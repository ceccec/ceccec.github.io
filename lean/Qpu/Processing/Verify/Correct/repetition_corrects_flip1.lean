import Qpu.General.Sha3.b
import Qpu.Processing.Verify.Correct.maj3

namespace Qpu.Verify.Correct

/-- A flip in position 1 is repaired. -/
theorem repetition_corrects_flip1 (b : Bool) : maj3 b (!b) b = b := by
  cases b <;> decide

end Qpu.Verify.Correct
