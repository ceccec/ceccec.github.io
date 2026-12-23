import Qpu.Physics.Laureate.after
import Qpu.Physics.Laureate.quote
import Qpu.Physics.PhysicalConstant.bytes

namespace Laureate

/-- a field's value: the bytes from its marker to the closing quote -/
def field (marker slice : String) : List UInt8 := (after (bytes marker) (bytes slice)).takeWhile (· != quote)

end Laureate
