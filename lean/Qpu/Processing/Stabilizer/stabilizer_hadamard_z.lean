import Qpu.Processing.Stabilizer.conjH
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_hadamard_z : conjH pz = (false, px) := by decide

end Qpu.Verify.Stabilizer
