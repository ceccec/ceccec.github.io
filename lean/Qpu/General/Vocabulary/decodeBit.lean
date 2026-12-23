import Qpu.General.Octave.c
import Qpu.General.Sha3.b

namespace Vocabulary

/-- The bit two of three positions agree on. -/
def decodeBit : List Bool → Bool
  | [a, b, c] => (a && b) || (a && c) || (b && c)
  | _ => false





end Vocabulary
