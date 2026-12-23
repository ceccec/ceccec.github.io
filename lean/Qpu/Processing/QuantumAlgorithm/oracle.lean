import Qpu.General.Octave.c
import Qpu.Physics.Operator
import Qpu.Processing.QuantumAlgorithm.fval

namespace QuantumAlgorithm
open HilbertSpace Operator QuantumGate

/-- the phase oracle of `f`: the sign (−1)^f(x) on basis state `x` -/
def oracle (f : Nat) : Mat := fun r c => if r = c then (if fval f r then -1 else 1) else 0

end QuantumAlgorithm
