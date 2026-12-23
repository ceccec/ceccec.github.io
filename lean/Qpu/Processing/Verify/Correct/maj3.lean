import Qpu.General.Octave.c
import Qpu.General.Sha3.b

namespace Qpu.Verify.Correct

/-- Majority of three bits — the repetition-code decoder. -/
def maj3 (a b c : Bool) : Bool := (a && b) || (a && c) || (b && c)




end Qpu.Verify.Correct
