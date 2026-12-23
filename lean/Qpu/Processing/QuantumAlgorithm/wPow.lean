import Qpu.General.MlDsa.k
import Qpu.Processing.QuantumGate.ZW

namespace QuantumAlgorithm
open HilbertSpace Operator QuantumGate

/-- ω to the power `k`, ω⁸ = 1 -/
def wPow (k : Nat) : ZW := (List.range (k % 8)).foldl (fun x _ => x * ZW.ω) 1

end QuantumAlgorithm
