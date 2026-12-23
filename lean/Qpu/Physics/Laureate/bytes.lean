import Qpu.Physics.PhysicalConstant.bytes

namespace Laureate

/-- a slice's UTF-8 bytes (ISO/IEC 10646; every slice below is ASCII), read without `Classical.choice` -/
def bytes (slice : String) : List UInt8 := slice.toUTF8.data.toList

end Laureate
