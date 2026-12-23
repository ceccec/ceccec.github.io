import Qpu.General.Sha3.w
import Qpu.Information.Qubit.held
import Qpu.Physics.HilbertSpace.i
import Qpu.Physics.PhysicalConstant.digits

namespace Qubit

/-- the digits that hold qubits at width `w`, in digit order -/
def holding (w : Nat) : List Nat := (List.range digits).filter fun i => held i w ≠ 0


end Qubit
