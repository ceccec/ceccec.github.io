import Qpu.General.Sha3.b
import Qpu.Processing.Verify.Correct.maj3

namespace Qpu.Verify.Correct

/-- Shor-style nesting: each inner block decoded by `maj3`, blocks by `maj3`,
    still corrects one inner flip (the 9-qubit structure at the decoder level). -/
theorem shor_nine_corrects_one (b : Bool) :
    maj3 (maj3 (!b) b b) (maj3 b b b) (maj3 b b b) = b := by
  cases b <;> decide

end Qpu.Verify.Correct
