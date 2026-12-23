import Qpu.General.MlDsa.k
import Qpu.Processing.QuantumAlgorithm.wPow
import Qpu.Processing.QuantumGate.ZW

namespace QuantumAlgorithm
open HilbertSpace Operator QuantumGate

/-- its inverse, unscaled: ω^(−jk) -/
def iqft (j k : Nat) : ZW := wPow (8 - j * k % 8)



end QuantumAlgorithm
