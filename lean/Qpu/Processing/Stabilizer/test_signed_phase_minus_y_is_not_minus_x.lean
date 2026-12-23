import Qpu.Processing.Stabilizer.applySignedS
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem test_signed_phase_minus_y_is_not_minus_x : applySignedS (true, py) ≠ (true, px) := by decide

end Qpu.Verify.Stabilizer
