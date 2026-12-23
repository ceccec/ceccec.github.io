import Qpu.General.Thousand.bound
import Qpu.General.Thousand.reflect

namespace Thousand

/-- An example and its reflection fill the bound exactly. -/
theorem reflect_add {x : Nat} (h : x ≤ bound) : reflect x + x = bound := by
  unfold reflect
  exact Nat.sub_add_cancel h

end Thousand
