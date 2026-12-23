import Qpu.Processing.Verify.Correct.errAt
import Qpu.Processing.Verify.Correct.recover

namespace Qpu.Verify.Correct

/-- A flip on qubit 3 is located exactly. -/
theorem steane_recovers_3 : recover (errAt 3) = 3 := by decide

end Qpu.Verify.Correct
