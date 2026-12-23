import Qpu.Processing.QuantumAlgorithm.fval

namespace QuantumAlgorithm
open HilbertSpace Operator QuantumGate

/-- a balanced function: exactly two of its four values are one -/
def balanced (f : Nat) : Bool := ((List.range 4).filter (fval f)).length == 2



end QuantumAlgorithm
