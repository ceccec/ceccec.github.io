import Qpu.Processing.Verify.Correct.errAt
import Qpu.Processing.Verify.Correct.syndrome

namespace Qpu.Verify.Correct

/-- Control: no error gives the zero syndrome (index 7 is out of range, hence
    the all-false vector). -/
theorem steane_no_error_is_silent : syndrome (errAt 7) = [false, false, false] := by decide

end Qpu.Verify.Correct
