import Qpu.General.Koblitz.isField
import Qpu.General.Koblitz.k283_sq

namespace Koblitz

theorem k283_field : isField 283 [283, 12, 7, 5, 0] = true := by
  unfold isField; rw [k283_sq]; decide +kernel

end Koblitz
