import Qpu.General.Sha3.w
import Qpu.Information.Qubit.rows

namespace QuantumProcessor
open Qubit

/-- the qubits of row `r` at width `w` -/
def width (w r : Nat) : Nat := (rows w).getD r 0


end QuantumProcessor
