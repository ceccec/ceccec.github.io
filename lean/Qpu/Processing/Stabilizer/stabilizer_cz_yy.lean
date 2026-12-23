import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_yy : conjCz (py, py) = (true, px, px) := by decide

end Qpu.Verify.Stabilizer
