import Qpu.Processing.Verify.Correct.minDistance

namespace Qpu.Verify.Correct

/-- Distance arithmetic: d = 2t + 1 pins t = 1 for the decided distance. -/
theorem steane_corrects_one : minDistance = 2 * 1 + 1 := by decide

end Qpu.Verify.Correct
