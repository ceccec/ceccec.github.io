import Qpu.Processing.Verify.Correct.errAt
import Qpu.Processing.Verify.Correct.recover

namespace Qpu.Verify.Correct

/-- A flip on qubit 0 is located exactly. -/
theorem steane_recovers_0 : recover (errAt 0) = 0 := by decide

end Qpu.Verify.Correct
