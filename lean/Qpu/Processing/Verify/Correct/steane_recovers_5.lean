import Qpu.Processing.Verify.Correct.errAt
import Qpu.Processing.Verify.Correct.recover

namespace Qpu.Verify.Correct

/-- A flip on qubit 5 is located exactly. -/
theorem steane_recovers_5 : recover (errAt 5) = 5 := by decide

end Qpu.Verify.Correct
