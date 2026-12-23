import Qpu.Processing.Stabilizer.applySignedCz
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem test_signed_cz_minus_xi : applySignedCz (true, px, pi) = (true, px, pz) := by decide

end Qpu.Verify.Stabilizer
