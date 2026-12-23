import Qpu.Processing.Stabilizer.applySignedH
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem test_signed_hadamard_plus_z : applySignedH (false, pz) = (false, px) := by decide

end Qpu.Verify.Stabilizer
