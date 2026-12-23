import Qpu.Processing.Stabilizer.conjS
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem phase_y_is_not_plus_x : conjS py ≠ (false, px) := by decide

end Qpu.Verify.Stabilizer
