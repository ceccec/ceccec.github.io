import Qpu.General.Sha3.l
import Qpu.General.Sha3.w
import Qpu.Processing.QuantumProcessor.Layers.edges
import Qpu.Processing.QuantumProcessor.Layers.layer

namespace QuantumProcessor.Layers
open Qubit QuantumProcessor

/-- the couplers of layer `l` that touch site `x` -/
def touching (w l : Nat) (x : Nat × Nat) : Nat :=
  ((edges w).filter fun e => layer e == l && (e.1 == x || e.2 == x)).length





end QuantumProcessor.Layers
