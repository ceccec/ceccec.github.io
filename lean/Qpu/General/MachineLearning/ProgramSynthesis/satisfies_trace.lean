import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.MachineLearning.ProgramSynthesis.trace

namespace Qpu.ProgramSynthesis

/-- Sketch "trace_based_synthesis": the traced program satisfies its own learned spec. -/
theorem satisfies_trace (e : Expr) (inputs : List Nat) : satisfies e (trace e inputs) := by
  intro ex hex
  simp [trace, List.mem_map] at hex
  obtain ⟨x, _, rfl⟩ := hex
  rfl

end Qpu.ProgramSynthesis
