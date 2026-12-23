import Qpu.Processing.Verify.Correct.errAt
import Qpu.Processing.Verify.Correct.recover

namespace Qpu.Verify.Correct

/-- Failure control: a two-bit error is miscorrected to a third position —
    this is exactly why Steane has distance 3, not 4. -/
theorem steane_miscorrects_double_error :
    recover ((errAt 0).zipWith (· ^^ ·) (errAt 1)) = 2 := by decide

end Qpu.Verify.Correct
