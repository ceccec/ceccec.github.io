import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem test_cz_does_not_commute_with_yy : conjCz (py, py) ≠ (false, py, py) := by decide

end Qpu.Verify.Stabilizer
