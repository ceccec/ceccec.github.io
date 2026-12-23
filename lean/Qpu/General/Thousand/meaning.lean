import Qpu.General.Lattice.n
import Qpu.General.Thousand.least

namespace Thousand

/-- The meaning of a number: every family formula that reaches it, with the size at which it does. -/
def meaning (n : Nat) : List (String × String × Nat) :=
  formulas.filterMap fun F => if F.f (least F.f n) = n then some (F.family, F.name, least F.f n) else none


end Thousand
