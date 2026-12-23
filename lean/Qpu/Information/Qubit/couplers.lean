import Qpu.General.Sha3.w
import Qpu.Information.Qubit.columnCouplers
import Qpu.Information.Qubit.rowCouplers

namespace Qubit

/-- the register's couplers -/
def couplers (w : Nat) : Nat := rowCouplers w + columnCouplers w









end Qubit
