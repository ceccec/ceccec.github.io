import Qpu.General.MachineLearning.ProgramSynthesis.succSpec
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.Sha2

namespace Qpu.ProgramSynthesis

/-- Worked example: at bound 4 the synthesiser finds `x + 1`, and nothing of size `≤ 3` fits. -/
theorem succ_synth : synth 4 succSpec = some (add var (lit 1)) ∧ synth 3 succSpec = none := by
  decide

end Qpu.ProgramSynthesis
