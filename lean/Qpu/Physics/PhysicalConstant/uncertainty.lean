import Qpu.Physics.PhysicalConstant.bytes
import Qpu.Physics.PhysicalConstant.digits

namespace PhysicalConstant

def uncertainty (row : String) : Nat :=
  digits ((((bytes row).drop 85).takeWhile (· != '('.toUInt8)).takeWhile (· != 'e'.toUInt8))


end PhysicalConstant
