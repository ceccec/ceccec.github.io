import Qpu.General.Thousand.bound
import Qpu.General.Thousand.reflect

namespace Thousand

/-- Every reflection strictly below the bound is strictly positive (`Nat.sub_pos_of_lt`). -/
theorem reflect_strict_pos {x : Nat} (h : x < bound) : 0 < reflect x :=
  Nat.sub_pos_of_lt h

end Thousand
