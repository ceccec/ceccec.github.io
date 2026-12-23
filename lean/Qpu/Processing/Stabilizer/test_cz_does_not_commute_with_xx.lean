import Qpu.Processing.Stabilizer.conjCz
import Qpu.Processing.Stabilizer.px

namespace Qpu.Verify.Stabilizer

theorem test_cz_does_not_commute_with_xx : conjCz (px, px) ≠ (false, px, px) := by decide

end Qpu.Verify.Stabilizer
