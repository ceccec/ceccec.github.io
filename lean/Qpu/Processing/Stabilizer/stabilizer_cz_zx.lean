import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_zx : conjCz (pz, px) = (false, pi, px) := by decide

end Qpu.Verify.Stabilizer
