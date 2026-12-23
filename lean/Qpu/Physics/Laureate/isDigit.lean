import Qpu.General.Sha3.b
import Qpu.Physics.PhysicalConstant.isDigit

namespace Laureate

def isDigit (b : UInt8) : Bool := '0'.toUInt8 ≤ b && b ≤ '9'.toUInt8

end Laureate
