import Qpu.General.Vocabulary.I
import Qpu.General.Vocabulary.Mat
import Qpu.Physics.HilbertSpace.Vec

namespace Vocabulary

/-- 3.2.15 eigenspace: every state is kept by the identity, so its eigenspace for the value one is the whole space. -/
theorem eigenspace_of_identity (v : Vec) : I.apply v = v := by
  simp [Mat.apply, I]

end Vocabulary
