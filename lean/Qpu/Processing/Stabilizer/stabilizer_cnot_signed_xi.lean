import Qpu.Processing.Stabilizer.conjCnotSigned
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.px

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cnot_signed_xi : conjCnotSigned (px, pi) = (false, px, px) := by decide

end Qpu.Verify.Stabilizer
