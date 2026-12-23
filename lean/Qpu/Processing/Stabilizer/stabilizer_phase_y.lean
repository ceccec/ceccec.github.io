import Qpu.Processing.Stabilizer.conjS
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem stabilizer_phase_y : conjS py = (true, px) := by decide

end Qpu.Verify.Stabilizer
