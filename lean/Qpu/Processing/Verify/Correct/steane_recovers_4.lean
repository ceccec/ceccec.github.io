import Qpu.Processing.Verify.Correct.errAt
import Qpu.Processing.Verify.Correct.recover

namespace Qpu.Verify.Correct

/-- A flip on qubit 4 is located exactly. -/
theorem steane_recovers_4 : recover (errAt 4) = 4 := by decide

end Qpu.Verify.Correct
