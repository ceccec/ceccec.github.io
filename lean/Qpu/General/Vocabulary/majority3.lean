import Qpu.General.Octave.c
import Qpu.General.Sha3.b

namespace Vocabulary

/-- The value two of three positions agree on. -/
def majority3 : List Nat → Nat
  | [a, b, c] => if a = b then a else if a = c then a else b
  | _ => 0


end Vocabulary
