import Qpu.General.Vocabulary.e0
import Qpu.General.Vocabulary.e1

namespace Vocabulary

/-- 3.2.14 eigenvalue: Z has the eigenvalues one and minus one, so its trace is zero and its determinant minus one. -/
theorem eigenvalues_of_z : Z.apply e0 = e0 ∧ Z.apply e1 = (0, -1) ∧ Z.trace = 0 ∧ Z.det = -1 := by decide

end Vocabulary
