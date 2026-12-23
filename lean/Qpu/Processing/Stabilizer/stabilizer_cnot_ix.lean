import Qpu.Processing.Stabilizer.conjCnot
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.px

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cnot_ix : conjCnot (pi, px) = (pi, px) := by decide

end Qpu.Verify.Stabilizer
