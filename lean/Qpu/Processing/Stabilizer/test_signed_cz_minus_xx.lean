import Qpu.Processing.Stabilizer.applySignedCz
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem test_signed_cz_minus_xx : applySignedCz (true, px, px) = (false, py, py) := by decide

end Qpu.Verify.Stabilizer
