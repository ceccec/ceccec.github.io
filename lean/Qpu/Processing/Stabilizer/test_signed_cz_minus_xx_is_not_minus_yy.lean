import Qpu.Processing.Stabilizer.applySignedCz
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem test_signed_cz_minus_xx_is_not_minus_yy : applySignedCz (true, px, px) ≠ (true, py, py) := by decide

end Qpu.Verify.Stabilizer
