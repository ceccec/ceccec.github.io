import Qpu.Processing.Stabilizer.conjCnotSigned
import Qpu.Processing.Stabilizer.px
import Qpu.Processing.Stabilizer.py
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cnot_signed_xy : conjCnotSigned (px, py) = (false, py, pz) := by decide

end Qpu.Verify.Stabilizer
