import Qpu.General.Sha3.w
import Qpu.Information.Qubit.rows

namespace Qubit

/-- the couplers inside the rows: neighbours along a digit's bits -/
def rowCouplers (w : Nat) : Nat := ((rows w).map (· - 1)).sum


end Qubit
