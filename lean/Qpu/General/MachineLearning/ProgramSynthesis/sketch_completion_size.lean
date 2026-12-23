import Qpu.General.MachineLearning.ProgramSynthesis.Sketch
import Qpu.General.MachineLearning.ProgramSynthesis.fill
import Qpu.General.MachineLearning.ProgramSynthesis.holes
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MachineLearning.ProgramSynthesis.size_fill
import Qpu.General.MachineLearning.ProgramSynthesis.skeleton

namespace Qpu.ProgramSynthesis

/-- Sketch "sketch_has_completion": filling the holes with the variable yields a program of size
skeleton + holes. -/
theorem sketch_completion_size (sk : Sketch) : size (fill sk var) = skeleton sk + holes sk := by
  simp [size_fill, size]

end Qpu.ProgramSynthesis
