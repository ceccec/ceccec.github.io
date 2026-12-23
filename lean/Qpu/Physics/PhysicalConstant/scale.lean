import Qpu.Physics.PhysicalConstant.exponent
import Qpu.Physics.PhysicalConstant.fraction_digits

namespace PhysicalConstant

def scale (row : String) : Nat := fraction_digits row + exponent row

end PhysicalConstant
