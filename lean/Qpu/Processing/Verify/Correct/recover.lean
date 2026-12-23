import Qpu.Processing.Verify.Correct.syndrome
import Qpu.Processing.Verify.Correct.syndromeVal

namespace Qpu.Verify.Correct

/-- Decode: the syndrome of a single-bit error identifies its position. -/
def recover (err : List Bool) : Nat := syndromeVal (syndrome err) - 1





end Qpu.Verify.Correct
