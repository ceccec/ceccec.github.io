import Qpu.Processing.Stabilizer.conjH
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem stabilizer_hadamard_y : conjH py = (true, py) := by decide

end Qpu.Verify.Stabilizer
