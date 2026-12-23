import Qpu.General.Lattice.n
import Qpu.General.Sha3.b
import Qpu.Physics.PhysicalConstant.digits
import Qpu.Physics.PhysicalConstant.isDigit

namespace Laureate

def digits (bs : List UInt8) : Nat :=
  bs.foldl (fun n b => if isDigit b then 10 * n + (b - '0'.toUInt8).toNat else n) 0

end Laureate
