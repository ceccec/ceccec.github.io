import Qpu.Processing.Verify.Correct.accepted
import Qpu.Processing.Verify.Correct.weight

namespace Qpu.Verify.Correct

def minDistance : Nat :=
  ((vectors.filter fun v => accepted v && weight v != 0).map weight).foldl min 7




end Qpu.Verify.Correct
