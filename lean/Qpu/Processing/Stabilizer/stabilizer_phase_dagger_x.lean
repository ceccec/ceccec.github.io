import Qpu.Processing.Stabilizer.applySignedSdg
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem stabilizer_phase_dagger_x : applySignedSdg (false, px) = (true, py) := by decide

end Qpu.Verify.Stabilizer
