import Qpu.General.Octave.c
import Qpu.Processing.Verify.MlKem.of

namespace Iso

/-- One term of ISO/IEC 4879:2024. -/
structure Clause where
  /-- the group of the standard: 3.`group` -/
  group : Nat
  /-- the place in the group: 3.`group`.`index` -/
  index : Nat
  /-- the term, as the standard names it -/
  name : String
  /-- the check the processor runs for the term -/
  check : String
  /-- the theorem that witnesses the term -/
  witness : Lean.Name





/-- The clause number as the standard writes it. -/
def Clause.number (c : Clause) : String := s!"3.{c.group}.{c.index}"



end Iso
