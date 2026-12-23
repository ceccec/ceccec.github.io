import Qpu.General.Vocabulary.e0
import Qpu.General.Vocabulary.e1
import Qpu.General.Vocabulary.inner

namespace Vocabulary

/-- 3.3.10 state fidelity: a basis state overlaps itself fully and the other basis state not at all. -/
theorem state_fidelity : inner e0 e0 = 1 ∧ inner e0 e1 = 0 ∧ inner (1, 1) e0 * inner (1, 1) e0 * 2 = inner (1, 1) (1, 1) := by
  decide

end Vocabulary
