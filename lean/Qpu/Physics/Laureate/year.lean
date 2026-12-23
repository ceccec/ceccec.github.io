import Qpu.Physics.Laureate.field
import Qpu.Physics.PhysicalConstant.digits

namespace Laureate

def year (slice : String) : Nat := digits (field "\"awardYear\":\"" slice)

end Laureate
