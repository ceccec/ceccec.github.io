import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_zz : conjCz (pz, pz) = (false, pz, pz) := by decide

end Qpu.Verify.Stabilizer
