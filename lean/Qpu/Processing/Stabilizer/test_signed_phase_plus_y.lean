import Qpu.Processing.Stabilizer.applySignedS
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem test_signed_phase_plus_y : applySignedS (false, py) = (true, px) := by decide

end Qpu.Verify.Stabilizer
