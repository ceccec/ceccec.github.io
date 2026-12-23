import Qpu.General.MachineLearning.ProgramSynthesis.Example
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies

namespace Qpu.ProgramSynthesis

/-- Sketch "input_output_consistency" at the level of a single example: a one-example
specification is always satisfiable, by the constant program. -/
theorem singleton_satisfiable (ex : Example) : satisfies (lit ex.2) [ex] := by
  intro e he
  simp at he
  subst he
  rfl

end Qpu.ProgramSynthesis
