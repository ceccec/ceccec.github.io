import Qpu.General.Vocabulary.level

namespace Vocabulary

/-- 3.3.6 physical qudit: the transitions between neighbouring levels differ, so each of three levels is addressed alone. -/
theorem physical_qudit_levels :
    level 5000 200 1 - level 5000 200 0 = 5000 ∧ level 5000 200 2 - level 5000 200 1 = 4800 ∧
    level 5000 200 3 - level 5000 200 2 = 4600 := by decide

end Vocabulary
