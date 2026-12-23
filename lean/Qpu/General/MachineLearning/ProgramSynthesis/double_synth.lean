import Qpu.General.MachineLearning.ProgramSynthesis.doubleSpec
import Qpu.General.MachineLearning.ProgramSynthesis.double_equiv
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies_of_equiv
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.MachineLearning.ProgramSynthesis.synth_minimal
import Qpu.General.MachineLearning.ProgramSynthesis.synth_sound
import Qpu.General.Sha2

namespace Qpu.ProgramSynthesis

/-- Worked example: the synthesiser returns `x + x` (size 3), not the equivalent `2 * x` (size 5),
and minimality confirms it. -/
theorem double_synth :
    synth 3 doubleSpec = some (add var var) ∧ size (add var var) ≤ size (mul (lit 2) var) := by
  have h3 : synth 3 doubleSpec = some (add var var) := by decide
  refine ⟨h3, synth_minimal h3 _ ?_⟩
  exact (satisfies_of_equiv double_equiv).mp (synth_sound h3)

end Qpu.ProgramSynthesis
