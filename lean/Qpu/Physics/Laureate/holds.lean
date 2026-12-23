import Qpu.General.Sha3.b

namespace Laureate

/-- whether `needle` occurs in `hay` -/
def holds (needle : List UInt8) : List UInt8 → Bool
  | [] => needle.isEmpty
  | b :: bs => needle.isPrefixOf (b :: bs) || holds needle bs

end Laureate
