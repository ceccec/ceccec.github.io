import Qpu.Processing.Stabilizer.applySignedH
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem test_signed_hadamard_plus_y : applySignedH (false, py) = (true, py) := by decide

end Qpu.Verify.Stabilizer
