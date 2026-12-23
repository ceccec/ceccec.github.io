import Qpu.Processing.Verify.Correct.minDistance

namespace Qpu.Verify.Correct

/-- Control: the decided distance cannot promise two corrections. -/
theorem steane_cannot_correct_two : minDistance < 2 * 2 := by decide

end Qpu.Verify.Correct
