import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_xz : conjCz (px, pz) = (false, px, pi) := by decide

end Qpu.Verify.Stabilizer
