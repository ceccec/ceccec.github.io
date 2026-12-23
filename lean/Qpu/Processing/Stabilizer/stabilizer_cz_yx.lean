import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_yx : conjCz (py, px) = (true, px, py) := by decide

end Qpu.Verify.Stabilizer
