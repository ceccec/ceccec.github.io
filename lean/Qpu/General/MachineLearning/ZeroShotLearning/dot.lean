import Qpu.General.Sha3.b
import Qpu.Processing.QuantumGate.dot

namespace Qpu.ZeroShot

/-- Dot product of natural-valued attribute vectors (common prefix). -/
def dot : List Nat → List Nat → Nat
  | [], _ => 0
  | _ :: _, [] => 0
  | a :: as, b :: bs => a * b + dot as bs


end Qpu.ZeroShot
