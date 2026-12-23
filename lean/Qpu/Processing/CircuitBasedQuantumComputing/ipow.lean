import Qpu.General.MlDsa.k
import Qpu.Physics.HilbertSpace.GI

namespace CircuitBasedQuantumComputing
open HilbertSpace Operator QuantumGate

/-- `i^k` -/
def ipow : Nat → GI
  | 0 => 1
  | k + 1 => GI.i * ipow k


end CircuitBasedQuantumComputing
