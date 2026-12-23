import Qpu.General.Advantage.unrank
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.Physics.Laureate.space
import Qpu.Physics.PhysicalConstant.digits
import Qpu.Processing.Verify.MlKem.of

namespace Advantage

/-- A receipt of one read by address: the sides, the address read, and the digits found there. -/
structure Receipt where
  /-- the size of each side of the space -/
  sizes : List Nat
  /-- the address that was read -/
  index : Nat
  /-- the digits found, one for each side -/
  digits : List Nat





/-- A receipt holds when its address is in the space and its digits are the variation at that address. -/
def Receipt.holds (r : Receipt) : Bool := decide (r.index < space r.sizes) && r.digits == unrank r.sizes r.index






/-- The reads a receipt records: one for each side. -/
def Receipt.reads (r : Receipt) : Nat := r.sizes.length






/-- The steps a walk takes to reach the same variation: every variation before it, and it. -/
def Receipt.walk (r : Receipt) : Nat := r.index + 1








end Advantage
