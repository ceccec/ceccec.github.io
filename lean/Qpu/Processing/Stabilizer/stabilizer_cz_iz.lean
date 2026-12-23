import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_iz : conjCz (pi, pz) = (false, pi, pz) := by decide

end Qpu.Verify.Stabilizer
