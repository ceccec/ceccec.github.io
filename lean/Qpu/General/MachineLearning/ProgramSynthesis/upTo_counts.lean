import Qpu.General.MachineLearning.ProgramSynthesis.upTo

namespace Qpu.ProgramSynthesis

/-- Labelled worked example: exact counts of the search space for small bounds. -/
theorem upTo_counts :
    (upTo 1).length = 2 ∧ (upTo 2).length = 3 ∧ (upTo 3).length = 12 ∧ (upTo 4).length = 21 := by
  decide

end Qpu.ProgramSynthesis
