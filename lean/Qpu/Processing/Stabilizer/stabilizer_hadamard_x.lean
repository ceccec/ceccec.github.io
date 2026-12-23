import Qpu.Processing.Stabilizer.conjH
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_hadamard_x : conjH px = (false, pz) := by decide

end Qpu.Verify.Stabilizer
