import Qpu.Processing.Stabilizer.applySignedS
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem test_signed_phase_minus_y : applySignedS (true, py) = (false, px) := by decide

end Qpu.Verify.Stabilizer
