import Qpu.Processing.Stabilizer.applySignedH
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem test_signed_hadamard_minus_x : applySignedH (true, px) = (true, pz) := by decide

end Qpu.Verify.Stabilizer
