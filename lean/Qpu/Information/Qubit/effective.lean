import Qpu.General.Sha3.w
import Qpu.Information.Qubit.held
import Qpu.Physics.PhysicalConstant.digits

namespace Qubit

/-- the qubits one address holds at width `w`: the sum of its rows -/
def effective (w : Nat) : Nat := ((List.range digits).map (held · w)).sum


end Qubit
