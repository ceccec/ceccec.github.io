import Qpu.Physics.PhysicalConstant.bytes

namespace PhysicalConstant

def value (row : String) : List UInt8 := ((bytes row).drop 60).takeWhile (· != '('.toUInt8)

end PhysicalConstant
