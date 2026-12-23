import Qpu.Processing.Stabilizer.conjS
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem stabilizer_phase_x : conjS px = (false, py) := by decide

end Qpu.Verify.Stabilizer
