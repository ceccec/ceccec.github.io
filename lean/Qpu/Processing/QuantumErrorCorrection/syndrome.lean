import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.QuantumErrorCorrection.hamming
import Qpu.Processing.Verify.Correct.syndrome

namespace QuantumErrorCorrection

/-- the syndrome of one error on qubit `i` (0 to 6): the checks it trips, read as a number -/
def syndrome (i : Nat) : Nat := (List.range 3).foldl (fun s j => s + if hamming j i then 2 ^ j else 0) 0



end QuantumErrorCorrection
