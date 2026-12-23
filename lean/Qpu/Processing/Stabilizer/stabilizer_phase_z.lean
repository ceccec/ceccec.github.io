import Qpu.Processing.Stabilizer.conjS
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_phase_z : conjS pz = (false, pz) := by decide

end Qpu.Verify.Stabilizer
