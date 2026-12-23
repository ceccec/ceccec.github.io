import Qpu.General.Sha3.w
import Qpu.Information.Qubit.held
import Qpu.Information.Qubit.holding

namespace Qubit

/-- the rows of the device: the qubits of each digit that holds any, in digit order -/
def rows (w : Nat) : List Nat := (holding w).map (held · w)


end Qubit
