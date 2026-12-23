import Qpu.General.Koblitz.isField
import Qpu.General.Koblitz.k409_sq

namespace Koblitz

theorem k409_field : isField 409 [409, 87, 0] = true := by
  unfold isField; rw [k409_sq]; decide +kernel

end Koblitz
