import Qpu.General.MlDsa.k
import Qpu.General.Sha2
import Qpu.General.Sha3.w

namespace QuantumProcessor
open Qubit

/-- the sites reached from (0, 0) in `k` steps -/
def reach (w : Nat) : Nat → List (Nat × Nat)
  | 0 => [(0, 0)]
  | k + 1 => step w (reach w k)





end QuantumProcessor
