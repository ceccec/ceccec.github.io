import Qpu.Processing.Stabilizer.applySignedH
import Qpu.Processing.Stabilizer.py

namespace Qpu.Verify.Stabilizer

theorem test_signed_hadamard_minus_y_is_not_minus_y : applySignedH (true, py) ≠ (true, py) := by decide

end Qpu.Verify.Stabilizer
