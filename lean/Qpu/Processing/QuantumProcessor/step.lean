import Qpu.General.Sha2
import Qpu.General.Sha3.w
import Qpu.Processing.QuantumProcessor.coupled
import Qpu.Processing.QuantumProcessor.sites

namespace QuantumProcessor
open Qubit

/-- one step of reach: every site already reached, or coupled to one -/
def step (w : Nat) (s : List (Nat × Nat)) : List (Nat × Nat) :=
  (sites w).filter fun x => s.contains x || s.any (coupled x)


end QuantumProcessor
