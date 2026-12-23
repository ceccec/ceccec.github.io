import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b

namespace CircuitBasedQuantumComputing
open HilbertSpace Operator QuantumGate

/-- the sign flip the rule adds: `i^2 = −1` when `b` holds -/
def signFlip (k : Nat) (b : Bool) : Nat := (k + if b then 2 else 0) % 4


end CircuitBasedQuantumComputing
