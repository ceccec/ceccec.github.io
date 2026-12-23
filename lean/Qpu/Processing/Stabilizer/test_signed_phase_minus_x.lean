import Qpu.Processing.Stabilizer.applySignedS
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem test_signed_phase_minus_x : applySignedS (true, px) = (true, py) := by decide

end Qpu.Verify.Stabilizer
