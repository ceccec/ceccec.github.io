import Qpu.Processing.Stabilizer.conjCnot
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.px

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cnot_xi : conjCnot (px, pi) = (px, px) := by decide

end Qpu.Verify.Stabilizer
