import Qpu.Processing.Stabilizer.applySignedH
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem test_signed_hadamard_plus_x : applySignedH (false, px) = (false, pz) := by decide

end Qpu.Verify.Stabilizer
