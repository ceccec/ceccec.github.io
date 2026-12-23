import Qpu.Physics.PhysicalConstant.value

namespace PhysicalConstant

def significand (row : String) : List UInt8 := (value row).takeWhile (· != 'e'.toUInt8)

end PhysicalConstant
