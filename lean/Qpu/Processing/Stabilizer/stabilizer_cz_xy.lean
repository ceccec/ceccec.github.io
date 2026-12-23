import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_xy : conjCz (px, py) = (true, py, px) := by decide

end Qpu.Verify.Stabilizer
