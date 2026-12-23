import Qpu.General.Sha3.b
import Qpu.Processing.Verify.Correct.maj3

namespace Qpu.Verify.Correct

/-- A flip in position 0 is repaired by the two healthy copies. -/
theorem repetition_corrects_flip0 (b : Bool) : maj3 (!b) b b = b := by
  cases b <;> decide

end Qpu.Verify.Correct
