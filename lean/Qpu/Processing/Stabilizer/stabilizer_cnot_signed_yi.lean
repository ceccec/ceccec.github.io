import Qpu.Processing.Stabilizer.conjCnotSigned
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cnot_signed_yi : conjCnotSigned (py, pi) = (false, py, px) := by decide

end Qpu.Verify.Stabilizer
