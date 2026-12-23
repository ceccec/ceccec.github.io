import Qpu.General.Thousand.Formula
import Qpu.General.Thousand.bound
import Qpu.General.Thousand.least

namespace Thousand

/-- How many examples a formula has below the bound: the sizes before it first reaches `2 ^ 1000`. -/
def examplesBelow (F : Formula) : Nat := least F.f bound


end Thousand
