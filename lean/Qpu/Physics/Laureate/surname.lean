import Qpu.Physics.Laureate.knownName
import Qpu.Physics.Laureate.space

namespace Laureate

/-- the word a theorem takes its name from: the last word of the laureate's known name -/
def surname (slice : String) : List UInt8 := ((knownName slice).reverse.takeWhile (· != space)).reverse

end Laureate
