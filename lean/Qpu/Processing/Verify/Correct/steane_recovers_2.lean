import Qpu.Processing.Verify.Correct.errAt
import Qpu.Processing.Verify.Correct.recover

namespace Qpu.Verify.Correct

/-- A flip on qubit 2 is located exactly. -/
theorem steane_recovers_2 : recover (errAt 2) = 2 := by decide

end Qpu.Verify.Correct
