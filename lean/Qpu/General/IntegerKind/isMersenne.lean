import Qpu.General.AesGcm
import Qpu.General.IntegerKind.anyBelow
import Qpu.General.IntegerKind.mersenneAt
import Qpu.General.MlDsa.k


/-- Whether an integer carries the Mersenne form, searched over the register's own width. -/
def isMersenne (m : Nat) : Bool := anyBelow (fun k => mersenneAt k == m) bits
