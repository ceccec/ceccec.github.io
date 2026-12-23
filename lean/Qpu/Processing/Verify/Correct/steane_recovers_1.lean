import Qpu.Processing.Verify.Correct.errAt
import Qpu.Processing.Verify.Correct.recover

namespace Qpu.Verify.Correct

/-- A flip on qubit 1 is located exactly. -/
theorem steane_recovers_1 : recover (errAt 1) = 1 := by decide

end Qpu.Verify.Correct
