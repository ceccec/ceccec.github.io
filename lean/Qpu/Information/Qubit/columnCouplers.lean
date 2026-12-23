import Qpu.General.Sha3.w
import Qpu.Information.Qubit.pairsMin
import Qpu.Information.Qubit.rows

namespace Qubit

/-- the couplers between rows -/
def columnCouplers (w : Nat) : Nat := pairsMin (rows w)


end Qubit
