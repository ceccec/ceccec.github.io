import Qpu.General.Vocabulary.remaining

namespace Vocabulary

/-- 3.2.21 relaxation time: a population halves with each half-life and is gone after finitely many. -/
theorem relaxation_halves : remaining 1024 1 = 512 ∧ remaining 1024 10 = 1 ∧ remaining 1024 11 = 0 := by decide

end Vocabulary
