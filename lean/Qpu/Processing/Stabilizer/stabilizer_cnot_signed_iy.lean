import Qpu.Processing.Stabilizer.conjCnotSigned
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.py
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cnot_signed_iy : conjCnotSigned (pi, py) = (false, pz, py) := by decide

end Qpu.Verify.Stabilizer
