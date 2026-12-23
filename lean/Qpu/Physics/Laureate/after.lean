import Qpu.General.Sha3.b

namespace Laureate

/-- the bytes after the first occurrence of `marker`, and none when the slice does not hold it -/
def after (marker : List UInt8) : List UInt8 → List UInt8
  | [] => []
  | b :: bs => if marker.isPrefixOf (b :: bs) then (b :: bs).drop marker.length else after marker bs

end Laureate
