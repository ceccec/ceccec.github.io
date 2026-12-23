import Qpu.Processing.Stabilizer.conjCnot
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cnot_yi : conjCnot (py, pi) = (py, px) := by decide

end Qpu.Verify.Stabilizer
