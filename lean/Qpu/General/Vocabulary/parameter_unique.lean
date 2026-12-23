import Qpu.General.Sha3.w
import Qpu.General.Vocabulary.model

namespace Vocabulary

/-- 3.1.2 model parameter: the parameter that fits the first observation is unique. -/
theorem parameter_unique (w : Int) (h : model w 1 = 3) : w = 3 := by
  simp [model] at h; exact h

end Vocabulary
