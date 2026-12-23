import Qpu.General.Vocabulary.inner
import Qpu.Physics.HilbertSpace.Vec

namespace Vocabulary

/-- 3.3.11 fidelity: the overlap of two states does not depend on their order. -/
theorem fidelity_symmetric (u v : Vec) : inner u v = inner v u := by
  simp [inner, Int.mul_comm]

end Vocabulary
