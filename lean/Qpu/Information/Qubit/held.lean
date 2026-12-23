import Qpu.General.Sha3.w
import Qpu.Information.Qubit.gateway
import Qpu.Information.Qubit.variantAt
import Qpu.Information.Qubit.versionAt
import Qpu.Physics.HilbertSpace.i

namespace Qubit

/-- the qubits digit `i` holds at hexbit width `w` -/
def held (i w : Nat) : Nat := if i = versionAt then 0 else if i = variantAt then w - gateway else w


end Qubit
