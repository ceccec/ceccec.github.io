import Qpu.Processing.Stabilizer.applySignedCz
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem test_signed_cz_plus_xi : applySignedCz (false, px, pi) = (false, px, pz) := by decide

end Qpu.Verify.Stabilizer
