import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_zi : conjCz (pz, pi) = (false, pz, pi) := by decide

end Qpu.Verify.Stabilizer
