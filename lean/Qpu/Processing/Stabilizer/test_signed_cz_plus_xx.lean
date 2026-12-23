import Qpu.Processing.Stabilizer.applySignedCz
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem test_signed_cz_plus_xx : applySignedCz (false, px, px) = (true, py, py) := by decide

end Qpu.Verify.Stabilizer
