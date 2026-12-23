import Qpu.General.MachineLearning.ProgramSynthesis.doubleSpec
import Qpu.General.MachineLearning.ProgramSynthesis.propagate
import Qpu.General.MachineLearning.ProgramSynthesis.upTo
import Qpu.General.Sha2

namespace Qpu.ProgramSynthesis

/-- Worked example: pruning the size-3 space by the first doubling example leaves exactly the
programs with `1 ↦ 2`, and propagating both examples leaves exactly `x + x`. -/
theorem double_propagate : propagate doubleSpec (upTo 3) = [add var var] := by
  decide

end Qpu.ProgramSynthesis
