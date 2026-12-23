import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.pi
import Qpu.Processing.Stabilizer.py
import Qpu.Processing.Stabilizer.pz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_yz : conjCz (py, pz) = (false, py, pi) := by decide

end Qpu.Verify.Stabilizer
