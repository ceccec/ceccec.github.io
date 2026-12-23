import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.py
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_iy : conjCz (pi, py) = (false, pz, py) := by decide

end Qpu.Verify.Stabilizer
