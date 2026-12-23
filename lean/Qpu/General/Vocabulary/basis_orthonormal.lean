import Qpu.General.Vocabulary.e0
import Qpu.General.Vocabulary.e1
import Qpu.General.Vocabulary.inner

namespace Vocabulary

/-- 3.2.9 basis states: the basis states have unit length and are orthogonal. -/
theorem basis_orthonormal : inner e0 e0 = 1 ∧ inner e1 e1 = 1 ∧ inner e0 e1 = 0 := by decide

end Vocabulary
