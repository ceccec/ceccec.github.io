import Qpu.Physics.Laureate.field
import Qpu.Physics.PhysicalConstant.digits

namespace Laureate

def sortOrder (slice : String) : Nat := digits (field "\"sortOrder\":\"" slice)

end Laureate
