import Qpu.Processing.Stabilizer.conjCnotSigned
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cnot_signed_yy : conjCnotSigned (py, py) = (true, px, pz) := by decide

end Qpu.Verify.Stabilizer
