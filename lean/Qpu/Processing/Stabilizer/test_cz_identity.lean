import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.pi

namespace Qpu.Verify.Stabilizer

theorem test_cz_identity : conjCz (pi, pi) = (false, pi, pi) := by decide

end Qpu.Verify.Stabilizer
