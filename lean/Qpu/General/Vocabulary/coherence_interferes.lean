import Qpu.General.Vocabulary.e0

namespace Vocabulary

/-- 3.2.18 quantum coherence: two Hadamard gates in a row return the basis state, because the second amplitude cancels. -/
theorem coherence_interferes : Hd.apply (Hd.apply e0) = (2, 0) := by decide

end Vocabulary
