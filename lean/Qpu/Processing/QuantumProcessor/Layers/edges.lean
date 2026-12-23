import Qpu.General.Sha3.b
import Qpu.General.Sha3.w
import Qpu.Processing.QuantumProcessor.Layers.key
import Qpu.Processing.QuantumProcessor.coupled
import Qpu.Processing.QuantumProcessor.sites

namespace QuantumProcessor.Layers
open Qubit QuantumProcessor

/-- the couplers at width `w`, each unordered pair once -/
def edges (w : Nat) : List ((Nat × Nat) × (Nat × Nat)) :=
  (sites w).flatMap fun a => ((sites w).filter fun b => coupled a b && decide (key a < key b)).map fun b => (a, b)


end QuantumProcessor.Layers
