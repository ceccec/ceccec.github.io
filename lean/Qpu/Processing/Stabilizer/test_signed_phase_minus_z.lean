import Qpu.Processing.Stabilizer.applySignedS
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem test_signed_phase_minus_z : applySignedS (true, pz) = (true, pz) := by decide

end Qpu.Verify.Stabilizer
