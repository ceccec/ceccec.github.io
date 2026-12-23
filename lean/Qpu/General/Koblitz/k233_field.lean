import Qpu.General.Koblitz.isField
import Qpu.General.Koblitz.k233_sq

namespace Koblitz

theorem k233_field : isField 233 [233, 74, 0] = true := by
  unfold isField; rw [k233_sq]; decide

end Koblitz
