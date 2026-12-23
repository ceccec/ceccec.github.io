import Qpu.Physics.PhysicalConstant.isDigit
import Qpu.Physics.PhysicalConstant.significand

namespace PhysicalConstant

def fraction_digits (row : String) : Nat := (((significand row).dropWhile (· != '.'.toUInt8)).filter isDigit).length

end PhysicalConstant
