import Qpu.General.AesGcm

namespace Vocabulary

/-- Whether the count of true bits of a list is odd. -/
def odd (bits : List Bool) : Bool := bits.foldl xor false


end Vocabulary
