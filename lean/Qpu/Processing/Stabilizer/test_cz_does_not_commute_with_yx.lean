import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem test_cz_does_not_commute_with_yx : conjCz (py, px) ≠ (false, py, px) := by decide

end Qpu.Verify.Stabilizer
