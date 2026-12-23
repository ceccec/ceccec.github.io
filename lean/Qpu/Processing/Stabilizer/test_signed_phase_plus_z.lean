import Qpu.Processing.Stabilizer.applySignedS
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem test_signed_phase_plus_z : applySignedS (false, pz) = (false, pz) := by decide

end Qpu.Verify.Stabilizer
