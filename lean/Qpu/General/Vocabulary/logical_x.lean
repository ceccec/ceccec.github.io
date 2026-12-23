import Qpu.General.Sha3.b
import Qpu.General.Vocabulary.decodeBit
import Qpu.General.Vocabulary.encodeBit

namespace Vocabulary

/-- 3.3.9 logical operator: flipping every physical bit flips the encoded bit and nothing else. -/
theorem logical_x (b : Bool) : decodeBit ((encodeBit b).map (!·)) = !b := by
  cases b <;> rfl

end Vocabulary
