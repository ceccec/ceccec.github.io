import Qpu.Physics.PhysicalConstant.digits
import Qpu.Physics.PhysicalConstant.significand

namespace PhysicalConstant

def mantissa (row : String) : Nat := digits (significand row)

end PhysicalConstant
