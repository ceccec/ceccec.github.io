import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.QuantumGate.ZW

namespace QuantumAlgorithm
open HilbertSpace Operator QuantumGate

/-- the sum of eight terms -/
def sum8 (f : Nat → ZW) : ZW := (List.range 8).foldl (fun s i => s + f i) 0

end QuantumAlgorithm
