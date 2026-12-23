import Qpu.Processing.Verify.MlKem.of

namespace Thousand

/-- A family formula: its family, its name and the function from a size to a count. -/
structure Formula where
  /-- the Clay family the formula belongs to -/
  family : String
  /-- the name of the definition -/
  name : String
  /-- the definition itself -/
  f : Nat → Nat


end Thousand
