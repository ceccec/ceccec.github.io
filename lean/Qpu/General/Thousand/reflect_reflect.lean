import Qpu.General.Thousand.bound
import Qpu.General.Thousand.reflect

namespace Thousand

/-- Reflecting an example twice gives it back: σ is an involution below the bound. -/
theorem reflect_reflect {x : Nat} (h : x ≤ bound) : reflect (reflect x) = x := by
  unfold reflect
  exact Nat.sub_sub_self h

end Thousand
