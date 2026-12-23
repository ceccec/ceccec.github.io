import Qpu.General.Sha3.w
import Qpu.Processing.QuantumProcessor.coupled
import Qpu.Processing.QuantumProcessor.sites

namespace QuantumProcessor
open Qubit

/-- the sites coupled to `x` -/
def degree (w : Nat) (x : Nat × Nat) : Nat := ((sites w).filter (coupled x)).length


end QuantumProcessor
