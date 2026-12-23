import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_xx : conjCz (px, px) = (true, py, py) := by decide

end Qpu.Verify.Stabilizer
