import Qpu.Processing.Verify.Correct.errAt
import Qpu.Processing.Verify.Correct.recover

namespace Qpu.Verify.Correct

/-- A flip on qubit 6 is located exactly. -/
theorem steane_recovers_6 : recover (errAt 6) = 6 := by decide

end Qpu.Verify.Correct
