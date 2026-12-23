import Qpu.Physics.PhysicalConstant.digits
import Qpu.Physics.PhysicalConstant.value

namespace PhysicalConstant

def exponent (row : String) : Nat :=
  digits ((((value row).dropWhile (· != 'e'.toUInt8)).drop 1).takeWhile (· != ' '.toUInt8))

end PhysicalConstant
